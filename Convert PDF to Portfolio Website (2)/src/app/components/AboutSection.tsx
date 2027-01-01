import imgImage5 from "../../imports/Group10/96b87e5925fe8c863d3c2ebd980836fb2e59ddab.png";
import svgPaths from "../../imports/Group10/svg-wfc57y5erg";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#fbdae5", minHeight: "100vh" }}
    >
      {/* Grid line overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, rgba(197,55,113,0.15) 0px, rgba(197,55,113,0.15) 1px, transparent 1px, transparent 102px),
            repeating-linear-gradient(90deg, rgba(197,55,113,0.15) 0px, rgba(197,55,113,0.15) 1px, transparent 1px, transparent 102px)
          `,
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 py-20 flex flex-col lg:flex-row items-center gap-12 min-h-screen">
        {/* Left: Text content */}
        <div className="flex-1 max-w-[640px]">
          {/* "About me" script label */}
          <p
            className="mb-2"
            style={{
              fontFamily: "'La Belle Aurore', cursive",
              fontSize: "clamp(28px, 3vw, 40px)",
              color: "#717aba",
              letterSpacing: "-0.44px",
            }}
          >
            About me
          </p>

          {/* Decorative arrow */}
          <div className="mb-6">
            <svg viewBox="0 0 202 176" fill="none" width="120" height="104" className="opacity-80">
              <path d={svgPaths.p3e42e80} fill="#717ABA" />
              <path d={svgPaths.p35d05f80} stroke="#717ABA" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* "Hello!" */}
          <h2
            className="leading-none mb-4"
            style={{
              fontFamily: "'Libre Bodoni', serif",
              fontWeight: 700,
              fontSize: "clamp(72px, 10vw, 128px)",
              color: "#c53771",
            }}
          >
            Hello!
          </h2>

          {/* Name */}
          <p
            className="mb-6"
            style={{
              fontFamily: "'Libre Bodoni', serif",
              fontWeight: 700,
              fontSize: "clamp(20px, 2.5vw, 32px)",
              color: "#c53771",
            }}
          >
            I am ATKI Oumkaltoum.
          </p>

          {/* Bio */}
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(16px, 1.5vw, 20px)",
              color: "#000",
              textAlign: "justify",
            }}
          >
            <p
              className="mb-3"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
            >
              Greetings ladies &amp; gentlemen.
            </p>
            <p style={{ fontWeight: 400, lineHeight: 1.7 }}>
              I'm a creative and motivated graphic designer with a strong passion for
              visual storytelling and brand design. I thrive on exploring new challenges
              and opportunities that push the boundaries of my creativity. Known for my
              creative flair and the ability to deliver impactful designs, I'm always
              exploring new trends and techniques to sharpen my creative thinking and skills.
            </p>
          </div>
        </div>

        {/* Right: Photo */}
        <div className="flex-1 flex justify-center lg:justify-end lg:translate-y-20">
          <div
            className="relative overflow-hidden"
            style={{
              width: "clamp(280px, 40vw, 513px)",
              height: "clamp(380px, 55vw, 700px)",
              borderRadius: "24px",
            }}
          >
            <img
              src={imgImage5}
              alt="ATKI Oumkaltoum — portrait"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
