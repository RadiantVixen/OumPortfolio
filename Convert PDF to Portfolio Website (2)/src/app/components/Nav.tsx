import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Logofolio", href: "#logofolio" },
  { label: "Visual Identity", href: "#visual-identity" },
  { label: "UI / UX", href: "#ux" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(252,245,235,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(197,55,113,0.15)" : "none",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <a
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
          style={{ fontFamily: "'Libre Bodoni', serif", color: "#c53771" }}
          className="text-xl font-bold tracking-tight"
        >
          ATKI Oumkaltoum
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              style={{ fontFamily: "'Inter', sans-serif", color: "#c53771" }}
              className="text-sm font-semibold tracking-widest uppercase hover:opacity-70 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{ backgroundColor: "#c53771", transform: menuOpen ? "rotate(45deg) translateY(8px)" : "" }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{ backgroundColor: "#c53771", opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{ backgroundColor: "#c53771", transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ backgroundColor: "rgba(252,245,235,0.98)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              style={{ fontFamily: "'Inter', sans-serif", color: "#c53771" }}
              className="text-sm font-semibold tracking-widest uppercase py-2 border-b border-pink-100"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
