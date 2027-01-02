import imgMacBookAir3 from "../../imports/Group10/dd1bd5d41c9eee9b05fe6ce9e2c5afd6d978cc92.png";
import svgPaths from "../../imports/Group10/svg-wfc57y5erg";

interface CategoryCoverProps {
  id: string;
  title: string;
  backgroundColor: string;
  starColor: string;
}

export function CategoryCover({ id, title, backgroundColor, starColor }: CategoryCoverProps) {
  return (
    <section
      id={id}
      className="relative w-full min-h-[70svh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor }}
    >
      {/* Texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("${imgMacBookAir3}")`,
          backgroundSize: "1024px 1024px",
          backgroundPosition: "top left",
          opacity: 0.12,
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
        {/* Star decoration */}
        <div className="mb-8">
          <svg viewBox="0 0 90 90" fill="none" width="72" height="72">
            <path d={svgPaths.p29d96600} fill={starColor} />
          </svg>
        </div>

        {/* Title */}
        <h2
          className="leading-none tracking-tight text-white uppercase"
          style={{
            fontFamily: "'Phudu', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(36px, 10.5vw, 150px)",
            letterSpacing: "-1.65px",
          }}
        >
          {title}
        </h2>
      </div>
    </section>
  );
}
