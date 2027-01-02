import { useRef, useState, useEffect } from "react";
import Frame from "../../imports/Frame1-2/index";
import imgMacBookAir3 from "../../imports/Group10/dd1bd5d41c9eee9b05fe6ce9e2c5afd6d978cc92.png";
import svgPaths from "../../imports/Group10/svg-wfc57y5erg";
import imgNexstayCheckout from "../../imports/pdf_assets/Confirmation_et_paiement_page_1.png";
import imgNexstayConfirmation from "../../imports/pdf_assets/Confirmation_page_1.png";
import imgLemamerLogo from "../../imports/pdf_assets/LPM_logo_page_2.png";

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
      className="relative w-full min-h-[70svh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#717aba" }}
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

// ── NEXSTAY — booking and confirmation flow ───────────────────────────────
export function NexstayBookingSection() {
  return (
    <section className="relative w-full py-16 md:py-20 px-6 md:px-10" style={{ backgroundColor: "#fcf5eb" }}>
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 mb-12">
          <div className="max-w-[760px]">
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
              className="mb-4 leading-tight"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "clamp(24px, 3vw, 38px)",
                color: "#002a5c",
              }}
            >
              NEXSTAY — Booking &amp; Confirmation
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(15px, 1.3vw, 18px)",
                lineHeight: 1.7,
                color: "#526171",
              }}
            >
              A clear, reassuring reservation journey for Lemamer Property
              Management: guests review their stay, enter personal and payment
              details, then receive a concise booking confirmation. The French
              interface pairs NEXSTAY navy with soft neutrals.
            </p>
          </div>
          <div className="self-center w-[160px] h-[160px] md:w-[190px] md:h-[190px] rounded-2xl overflow-hidden border border-[#e5e7eb] bg-white shrink-0">
            <img
              src={imgLemamerLogo}
              alt="Lemamer Property Management — Votre patrimoine, notre priorité"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-6 md:gap-8">
          <figure className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,42,92,0.08)]">
            <figcaption className="px-6 py-4 text-sm font-medium tracking-wide text-[#002a5c]">
              01 / CONFIRMER ET PAYER
            </figcaption>
            <img
              src={imgNexstayCheckout}
              alt="NEXSTAY French booking checkout with stay dates, guest details, payment form, and reservation summary"
              className="block w-full h-auto"
            />
          </figure>
          <div className="flex flex-col gap-6">
            <figure className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,42,92,0.08)]">
              <figcaption className="px-6 py-4 text-sm font-medium tracking-wide text-[#002a5c]">
                02 / RÉSERVATION CONFIRMÉE
              </figcaption>
              <img
                src={imgNexstayConfirmation}
                alt="NEXSTAY French reservation confirmation with booking details, guest count, and total paid"
                className="block w-full h-auto"
              />
            </figure>
            <aside
              aria-label="Booking flow overview"
              className="rounded-[24px] border border-[#dfe3ef] bg-[#f0f2f8] p-6 md:p-8"
            >
              <h4 className="mb-6 text-lg font-semibold text-[#002a5c]">
                A booking journey built for confidence
              </h4>
              <ol className="space-y-5">
                {[
                  ["01", "Review the stay", "Check dates, guest count, and the property summary."],
                  ["02", "Add guest details", "Keep personal information together in one clear step."],
                  ["03", "Pay securely", "Review protected payment fields and cancellation terms."],
                  ["04", "Get confirmation", "See the reservation details and total paid at a glance."],
                ].map(([number, title, description]) => (
                  <li key={number} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#717aba] text-sm font-semibold text-white">
                      {number}
                    </span>
                    <div>
                      <p className="font-medium text-[#002a5c]">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#526171]">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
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
