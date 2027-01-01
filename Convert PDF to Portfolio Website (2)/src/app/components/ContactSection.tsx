export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full py-24 px-6 md:px-10 flex flex-col items-center justify-center"
      style={{ backgroundColor: "#fbdae5", minHeight: "50vh" }}
    >
      {/* Decorative grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, rgba(197,55,113,0.1) 0px, rgba(197,55,113,0.1) 1px, transparent 1px, transparent 80px),
            repeating-linear-gradient(90deg, rgba(197,55,113,0.1) 0px, rgba(197,55,113,0.1) 1px, transparent 1px, transparent 80px)
          `,
        }}
      />

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <p
          className="mb-4"
          style={{
            fontFamily: "'La Belle Aurore', cursive",
            fontSize: "clamp(24px, 3vw, 40px)",
            color: "#717aba",
          }}
        >
          Let's work together
        </p>
        <h2
          className="mb-8"
          style={{
            fontFamily: "'Libre Bodoni', serif",
            fontWeight: 700,
            fontSize: "clamp(40px, 7vw, 96px)",
            color: "#c53771",
            lineHeight: 1,
          }}
        >
          Get in Touch
        </h2>
        <p
          className="mb-10"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(15px, 1.5vw, 20px)",
            color: "#000",
            lineHeight: 1.7,
          }}
        >
          I'm always open to new projects, collaborations, and creative opportunities.
          Feel free to reach out if you'd like to work together.
        </p>
        <a
          href="mailto:hello@atkioumkaltoum.com"
          className="inline-block px-10 py-4 transition-all duration-300 hover:opacity-80"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "16px",
            color: "#fcf5eb",
            backgroundColor: "#c53771",
            borderRadius: "8px",
            textDecoration: "none",
            letterSpacing: "0.05em",
          }}
        >
          Say Hello
        </a>
      </div>

      {/* Footer */}
      <div
        className="relative z-10 mt-20 pt-10 border-t w-full max-w-[1280px] flex flex-col md:flex-row items-center justify-between gap-4"
        style={{ borderColor: "rgba(197,55,113,0.2)" }}
      >
        <p
          style={{
            fontFamily: "'Libre Bodoni', serif",
            fontWeight: 700,
            fontSize: "20px",
            color: "#c53771",
          }}
        >
          ATKI Oumkaltoum
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            color: "rgba(0,0,0,0.4)",
          }}
        >
          © 2027–2028 · Portfolio · Graphic Designer
        </p>
      </div>
    </section>
  );
}
