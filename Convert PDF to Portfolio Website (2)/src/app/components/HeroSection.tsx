import svgPaths from "../../imports/Group10/svg-wfc57y5erg";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#fcf5eb" }}
    >
      {/* Decorative background lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(197,55,113,0.08) 0px, rgba(197,55,113,0.08) 1px, transparent 1px, transparent calc(100% / 6))",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16">
        {/* "by ATKI Oumkaltoum" */}
        <p
          className="mb-4"
          style={{
            fontFamily: "'Playball', cursive",
            fontSize: "clamp(20px, 3vw, 48px)",
            color: "#000",
          }}
        >
          <span>by </span>
          <span>ATKI Oumkaltoum</span>
        </p>

        {/* PORTFOLIO heading */}
        <h1
          className="leading-none tracking-tight"
          style={{
            fontFamily: "'Libre Bodoni', serif",
            fontWeight: 700,
            fontSize: "clamp(64px, 11vw, 160px)",
            color: "#c53771",
          }}
        >
          PORTFOLIO
        </h1>

        {/* Decorative SVG underlines */}
        <div className="relative flex items-center justify-center gap-2 mt-2 w-full max-w-[700px]">
          {/* Pink wave */}
          <div className="flex-1 flex justify-end">
            <svg
              viewBox="0 0 212 64"
              fill="none"
              className="w-full max-w-[212px] h-auto"
              preserveAspectRatio="none"
            >
              <path d={svgPaths.p3c14d500} fill="#717ABA" />
            </svg>
          </div>
          <div className="flex flex-col gap-1">
            <svg viewBox="0 0 193 47" fill="none" className="w-full max-w-[193px] h-auto">
              <path d={svgPaths.p96adc00} fill="#717ABA" />
            </svg>
            <svg viewBox="0 0 88 25" fill="none" className="w-full max-w-[88px] h-auto mx-auto">
              <path d={svgPaths.p3ce80400} fill="white" />
            </svg>
          </div>
          <div className="flex-1">
            <svg viewBox="0 0 149 47" fill="none" className="w-full max-w-[149px] h-auto">
              <path d={svgPaths.p757a900} fill="#F282B0" />
            </svg>
          </div>
        </div>

        {/* Year */}
        <p
          className="mt-6 tracking-wide"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: "clamp(18px, 2.5vw, 42px)",
            color: "#717aba",
          }}
        >
          2025–2026
        </p>
      </div>

      {/* Bottom ticker strip */}
      <TickerBanner />
    </section>
  );
}

function TickerBanner() {
  const items = ["PORTFOLIO", "2026", "PORTFOLIO", "2026", "PORTFOLIO", "2026", "PORTFOLIO", "2026"];

  return (
    <div
      className="absolute bottom-0 left-0 right-0 overflow-hidden"
      style={{ backgroundColor: "#f5cd99", height: "64px" }}
    >
      <div
        className="flex items-center h-full gap-8 whitespace-nowrap"
        style={{ animation: "ticker 18s linear infinite" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 shrink-0"
            style={{
              fontFamily: "'Phudu', sans-serif",
              fontWeight: 700,
              fontSize: "28px",
              color: "#c53771",
            }}
          >
            {item}
            {item === "PORTFOLIO" && (
              <svg viewBox="0 0 33 33" fill="none" width="22" height="22" className="inline-block">
                <path d={svgPaths.p11e51200} fill="#C53771" />
              </svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
