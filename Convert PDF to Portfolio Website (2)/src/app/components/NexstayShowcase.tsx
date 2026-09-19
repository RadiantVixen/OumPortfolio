import svgPaths from "../../imports/Group10/svg-wfc57y5erg";

function NexstayLogo({ variant }: { variant: "light" | "dark" | "navy" }) {
  const bgColor = variant === "light" ? "#ffffff" : variant === "dark" ? "#000000" : "#002a5c";
  const pathFill = variant === "light" ? "#002A5C" : "#ffffff";
  const pathFill2 = variant === "light" ? "#818D98" : variant === "dark" ? "#FCF5EB" : "#FCF5EB";
  const textColor1 = variant === "light" ? "#002a5c" : "#ffffff";
  const textColor2 = variant === "light" ? "#818d98" : variant === "dark" ? "#fcf5eb" : "#fcf5eb";

  return (
    <div
      className="flex-1 flex flex-col items-center justify-center py-16 px-8"
      style={{ backgroundColor: bgColor, minHeight: "360px" }}
    >
      {/* Logo mark */}
      <div className="relative" style={{ width: "200px", height: "151px" }}>
        <svg
          viewBox="0 0 290.173 219.373"
          fill="none"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d={svgPaths.p1a657340}
            fill={pathFill}
            stroke={pathFill}
          />
          <path
            d={svgPaths.p1a63fc00}
            fill={pathFill}
            stroke={variant === "light" ? "#1C285C" : pathFill}
          />
          <path d={svgPaths.p39e15f20} fill={pathFill2} />
          <path
            d={svgPaths.p31af0ae0}
            fill={pathFill2}
            stroke={pathFill2}
          />
          <path d={svgPaths.p1e899800} fill="#967458" />
        </svg>
      </div>

      {/* NEXSTAY wordmark */}
      <p
        className="mt-4 tracking-[6.4px]"
        style={{ fontFamily: "'Kodchasan', sans-serif", fontSize: "clamp(32px, 4vw, 56px)" }}
      ><span style={{ color: textColor1, fontWeight: 700 }}>NEX</span><span style={{ color: textColor2, fontWeight: 700 }}>STAY</span></p>
    </div>
  );
}

export function NexstayShowcase() {
  return (
    <div className="w-full">
      {/* Split: white | black */}
      <div className="flex flex-col md:flex-row w-full" style={{ minHeight: "360px" }}>
        <NexstayLogo variant="light" />
        <NexstayLogo variant="dark" />
      </div>

      {/* Split: white | navy */}
      <div className="flex flex-col md:flex-row w-full" style={{ minHeight: "360px" }}>
        <NexstayLogo variant="light" />
        <NexstayLogo variant="navy" />
      </div>
    </div>
  );
}
