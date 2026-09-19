import type { MouseEvent } from "react";

const contents = [
  { number: "01", label: "ABOUT", href: "#about" },
  { number: "02", label: "LOGOFOLIO", href: "#logofolio" },
  { number: "03", label: "VISUAL IDENTITY", href: "#visual-identity" },
  { number: "04", label: "UI / UX", href: "#ux" },
  { number: "05", label: "CONTACT", href: "#contact" },
];

export function ContentsSection() {
  const handleNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative w-full py-24 px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: "#fcf5eb" }}
    >
      {/* Decorative vertical grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(197,55,113,0.07) 0px, rgba(197,55,113,0.07) 1px, transparent 1px, transparent calc(100% / 8))",
        }}
      />

      <div className="relative z-10 max-w-[1080px] mx-auto">
        {/* Script header */}
        <p
          className="mb-0 leading-none"
          style={{
            fontFamily: "'Neonderthaw', cursive",
            fontSize: "clamp(36px, 5vw, 64px)",
            color: "#717aba",
            letterSpacing: "-0.7px",
          }}
        >
          Table Of
        </p>

        {/* Main heading */}
        <h2
          className="mb-14 leading-none"
          style={{
            fontFamily: "'Libre Bodoni', serif",
            fontWeight: 700,
            fontSize: "clamp(52px, 8vw, 96px)",
            color: "#c53771",
          }}
        >
          Contents
        </h2>

        {/* Content list */}
        <ol className="flex flex-col gap-4">
          {contents.map((item) => (
            <li key={item.number}>
              <a
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="group flex items-baseline gap-6 hover:opacity-75 transition-opacity"
                style={{ textDecoration: "none" }}
              >
                <span
                  style={{
                    fontFamily: "'Phudu', sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(52px, 7vw, 96px)",
                    color: "rgba(245,205,153,0.85)",
                    letterSpacing: "-1px",
                    lineHeight: 1,
                  }}
                >
                  {item.number}
                </span>
                <span
                  style={{
                    fontFamily: "'Phudu', sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(28px, 4vw, 56px)",
                    color: "#c53771",
                    letterSpacing: "-0.5px",
                  }}
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
