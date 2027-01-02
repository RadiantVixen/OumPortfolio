import imgMain from "../../imports/Group10/abc58dddd537f128880cc6d3e303b608a8fc9d16.png";
import imgSeeds from "../../imports/Potted_pals.png";
import imgPouch from "../../imports/Potted_pals-1.png";
import imgBox from "../../imports/Potted_pals-2.png";
import imgMailer from "../../imports/Potted_pals-4.png";

export function PottedPalsSection() {
  return (
    <section
      className="relative w-full py-12 md:py-20 px-4 sm:px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: "#fcf5eb" }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(197,55,113,0.05) 0px, rgba(197,55,113,0.05) 1px, transparent 1px, transparent calc(100% / 8))",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto">

        {/* ── Header + hero row ── */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start mb-10 md:mb-14">

          {/* Text */}
          <div className="flex-1 max-w-[480px] lg:pt-4">
            <p
              className="mb-3"
              style={{
                fontFamily: "'La Belle Aurore', cursive",
                fontSize: "clamp(20px, 2vw, 32px)",
                color: "#717aba",
              }}
            >
              Case study
            </p>
            <h3
              className="mb-6 leading-tight"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "clamp(22px, 2.5vw, 32px)",
                color: "#000",
              }}
            >
              Potted Pals: Friendly Design for Green Living
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(15px, 1.3vw, 18px)",
                color: "#000",
                lineHeight: 1.75,
              }}
            >
              For this project, I developed a visual identity that bridges the gap between
              playful character design and premium minimalism. By pairing a friendly,
              heart-crowned mascot with a sophisticated sage and charcoal palette, I created
              a brand experience that feels both professional and personal. The centerpiece
              is the multifunctional "A-frame" packaging, which seamlessly transitions from
              a sleek carrying tote to an elegant display stand, ensuring the brand's story
              continues long after the initial unboxing.
            </p>
          </div>

          {/* Hero image */}
          <div className="w-full lg:w-auto flex-1 flex justify-center lg:justify-end">
            <div
              className="w-full overflow-hidden rounded-2xl md:rounded-[32px]"
              style={{
                maxWidth: "600px",
                height: "clamp(220px, 70vw, 520px)",
              }}
            >
              <img
                src={imgBox}
                alt="Potted Pals A-frame plant box"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ── Gallery grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">

          {/* Seeds display — spans 2 cols on lg */}
          <div
            className="lg:col-span-2 overflow-hidden rounded-2xl md:rounded-[24px]"
            style={{ height: "clamp(180px, 62vw, 420px)" }}
          >
            <img
              src={imgSeeds}
              alt="Potted Pals seed packet display"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Plant box / A-frame */}
          <div
            className="overflow-hidden rounded-2xl md:rounded-[24px]"
            style={{ height: "clamp(180px, 62vw, 420px)" }}
          >
            <img
              src={imgMain}
              alt="Potted Pals A-frame packaging"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Pouch mockup */}
          <div
            className="overflow-hidden rounded-2xl md:rounded-[24px]"
            style={{ height: "clamp(170px, 55vw, 380px)" }}
          >
            <img
              src={imgPouch}
              alt="Potted Pals seed pouch and stickers"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Mailer box — spans 2 cols on lg */}
          <div
            className="lg:col-span-2 overflow-hidden rounded-2xl md:rounded-[24px]"
            style={{ height: "clamp(170px, 55vw, 380px)" }}
          >
            <img
              src={imgMailer}
              alt="Potted Pals mailer box and branded tape"
              className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
