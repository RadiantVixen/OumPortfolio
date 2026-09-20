const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 8765;
const WORKSPACE = 'c:\\Users\\hp\\OneDrive\\Desktop\\oumsalon';
const OUTPUT_DIR = path.join(WORKSPACE, 'Convert PDF to Portfolio Website (2)', 'src', 'imports', 'pdf_assets');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const pdfFiles = [
  'Confirmation et paiement.pdf',
  'Confirmation.pdf',
  'LPM logo.pdf'
];

let pendingTasks = 0;
let server;

server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);

  if (parsedUrl.pathname === '/render.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>PDF Renderer</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
</head>
<body>
  <h1>Rendering PDFs...</h1>
  <div id="status"></div>
  <script>
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const pdfs = ${JSON.stringify(pdfFiles)};

    async function processPDF(filename) {
      document.getElementById('status').innerText = 'Processing ' + filename;
      const loadingTask = pdfjsLib.getDocument('/pdf?name=' + encodeURIComponent(filename));
      const pdf = await loadingTask.promise;
      console.log(filename + ' numPages:', pdf.numPages);

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');

        await page.render({ canvasContext: ctx, viewport }).promise;

        const dataUrl = canvas.toDataURL('image/png');
        await fetch('/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: filename,
            page: pageNum,
            dataUrl: dataUrl
          })
        });
      }
    }

    async function runAll() {
      for (const f of pdfs) {
        await processPDF(f);
      }
      document.getElementById('status').innerText = 'Done!';
      await fetch('/done', { method: 'POST' });
    }

    runAll().catch(e => {
      console.error(e);
      document.getElementById('status').innerText = 'Error: ' + e.message;
    });
  </script>
</body>
</html>
    `);
    return;
  }

  if (parsedUrl.pathname === '/pdf') {
    const filename = parsedUrl.searchParams.get('name');
    const filePath = path.join(WORKSPACE, filename);
    if (fs.existsSync(filePath)) {
      res.writeHead(200, { 'Content-Type': 'application/pdf' });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(404);
      res.end('File not found');
    }
    return;
  }

  if (parsedUrl.pathname === '/save' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const safeBaseName = data.filename.replace(/\.pdf$/i, '').replace(/[^a-zA-Z0-9_-]/g, '_');
        const outFileName = `${safeBaseName}_page_${data.page}.png`;
        const outPath = path.join(OUTPUT_DIR, outFileName);

        const base64Data = data.dataUrl.replace(/^data:image\/png;base64,/, '');
        fs.writeFileSync(outPath, Buffer.from(base64Data, 'base64'));
        console.log('Saved:', outFileName);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        console.error('Error saving:', e);
        res.writeHead(500);
        res.end(e.message);
      }
    });
    return;
  }

  if (parsedUrl.pathname === '/done' && req.method === 'POST') {
    console.log('All PDFs processed successfully!');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    setTimeout(() => {
      server.close();
      process.exit(0);
    }, 1000);
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const cmd = `"${chromePath}" --headless --disable-gpu http://localhost:${PORT}/render.html`;
  console.log('Launching headless Chrome...');
  exec(cmd, (err, stdout, stderr) => {
    if (err) {
      console.error('Chrome execution error:', err);
    }
  });
});
