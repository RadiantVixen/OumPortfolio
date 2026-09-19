import { useRef, useState, useEffect } from "react";
import Frame from "../../imports/Frame1-2/index";
import imgMacBookAir3 from "../../imports/Group10/dd1bd5d41c9eee9b05fe6ce9e2c5afd6d978cc92.png";
import svgPaths from "../../imports/Group10/svg-wfc57y5erg";

// Natural Figma canvas dimensions (phone screens repositioned to fit)
const CANVAS_W = 2500;
const CANVAS_H = 2160;

function ScaledFrame() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.47);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / CANVAS_W);
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{
        width: "100%",
        height: Math.round(CANVAS_H * scale),
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: CANVAS_W,
          height: CANVAS_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <Frame />
      </div>
    </div>
  );
}

// ── UI / UX category cover ────────────────────────────────────────────────
export function UXCategoryCover() {
  return (
    <section
      id="ux"
      className="relative w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#717aba", minHeight: "100vh" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("${imgMacBookAir3}")`,
          backgroundSize: "1024px 1024px",
          backgroundPosition: "top left",
          opacity: 0.1,
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="mb-8">
          <svg viewBox="0 0 90 90" fill="none" width="72" height="72">
            <path d={svgPaths.p29d96600} fill="#f5cd99" />
          </svg>
        </div>
        <h2
          className="leading-none tracking-tight text-white uppercase"
          style={{
            fontFamily: "'Phudu', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(60px, 12vw, 150px)",
            letterSpacing: "-1.65px",
          }}
        >
          UI / UX
        </h2>
      </div>
    </section>
  );
}

// ── NexDrive Plaza — full Figma frame, scaled to fit ──────────────────────
export function NexDriveSection() {
  return (
    <section
      className="relative w-full"
      style={{ backgroundColor: "#fcf5eb" }}
    >
      {/* Header text — padded and centred, separate from the frame */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-16 pb-10">
        {/* Case study label */}
        <p
          className="mb-2"
          style={{
            fontFamily: "'La Belle Aurore', cursive",
            fontSize: "clamp(20px, 2vw, 32px)",
            color: "#717aba",
          }}
        >
          UI / UX Case study
        </p>
        <h3
          className="leading-tight"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "clamp(22px, 2.5vw, 32px)",
            color: "#000",
          }}
        >
          NexDrive Plaza — Car Rental Booking App
        </h3>
      </div>

      {/* Frame — full section width so every element scales as large as possible */}
      <div
        className="w-full overflow-hidden rounded-[20px]"
        style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.10)" }}
      >
        <ScaledFrame />
      </div>
    </section>
  );
}
