import imgLogo from "../../imports/FORESTER_COFFEE_-_1.png";
import imgBags from "../../imports/FORESTER_COFFEE_-_2.png";
import imgCup from "../../imports/FORESTER_COFFEE_-_3.png";
import imgCarrier from "../../imports/FORESTER_COFFEE_-_4.png";

export function ForesterCoffeeSection() {
  return (
    <section
      className="relative w-full py-20 px-6 md:px-10 overflow-hidden"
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

        {/* ── Header + logo row ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center mb-14">

          {/* Text */}
          <div className="flex-1 max-w-[520px]">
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
              Forester Coffee – Brand Identity &amp; Design Project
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
              Forester Coffee is a modern coffee brand inspired by nature, craftsmanship,
              and the spirit of exploration. For this project, I developed a cohesive brand
              identity that reflects the company's commitment to premium-quality coffee and
              sustainable values. The work included logo design, visual identity development,
              packaging concepts, typography selection, color palette creation, and brand
              application across digital and print materials. The final result is a distinctive
              and memorable brand experience that blends rustic authenticity with contemporary
              aesthetics, helping Forester Coffee stand out in a competitive market while
              connecting with coffee enthusiasts on a deeper level.
            </p>
          </div>

          {/* Logo mark */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div
              className="overflow-hidden"
              style={{
                width: "clamp(240px, 35vw, 480px)",
                height: "clamp(240px, 35vw, 480px)",
                borderRadius: "32px",
                backgroundColor: "#f0efed",
              }}
            >
              <img
                src={imgLogo}
                alt="Forester Coffee logo — antlers and coffee cup mark"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ── Gallery grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Coffee bags — hero, spans 2 cols */}
          <div
            className="lg:col-span-2 overflow-hidden"
            style={{ borderRadius: "24px", height: "clamp(240px, 32vw, 440px)" }}
          >
            <img
              src={imgBags}
              alt="Forester Coffee packaging — three roast varieties"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Branded cup */}
          <div
            className="overflow-hidden"
            style={{ borderRadius: "24px", height: "clamp(240px, 32vw, 440px)" }}
          >
            <img
              src={imgCup}
              alt="Forester Coffee branded takeaway cup"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Carrier packaging — full width */}
          <div
            className="sm:col-span-2 lg:col-span-3 overflow-hidden flex items-center justify-center"
            style={{ borderRadius: "24px", height: "clamp(300px, 38vw, 560px)", backgroundColor: "#f5f4f2" }}
          >
            <img
              src={imgCarrier}
              alt="Forester Coffee carrier and espresso cup set"
              className="h-full w-auto object-contain transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
