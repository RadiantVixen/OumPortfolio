import type { ReactNode, CSSProperties } from "react";

interface ColorSwatch {
  color: string;
  label?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  swatches?: ColorSwatch[];
  brandName?: ReactNode;
  imageOnRight?: boolean;
  imageStyle?: CSSProperties;
}

interface ProjectSectionProps extends Omit<Project, "id"> {
  additionalContent?: ReactNode;
}

export function ProjectSection({
  title,
  description,
  imageSrc,
  imageAlt,
  swatches,
  brandName,
  imageOnRight = true,
  imageStyle,
  additionalContent,
}: ProjectSectionProps) {
  const textBlock = (
    <div className="flex-1 max-w-[500px] flex flex-col justify-center">
      <h3
        className="mb-4 md:mb-6"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "clamp(22px, 2.5vw, 32px)",
          color: "#000",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 400,
          fontSize: "clamp(15px, 1.3vw, 20px)",
          color: "#000",
          lineHeight: 1.7,
        }}
      >
        {description}
      </p>
      {swatches && swatches.length > 0 && (
        <div className="flex gap-3 mt-6 md:mt-8">
          {swatches.map((swatch, i) => (
            <div
              key={i}
              title={swatch.label}
              className="h-10 w-10 rounded-[10px] sm:h-[52px] sm:w-[52px]"
              style={{ backgroundColor: swatch.color }}
            />
          ))}
        </div>
      )}
      {brandName && <div className="mt-6 md:mt-8">{brandName}</div>}
    </div>
  );

  const imageBlock = (
    <div className="flex-1 w-full flex justify-center">
      <div
        className="relative w-full max-w-[600px] overflow-hidden rounded-[28px] md:rounded-[60px]"
        style={{
          height: "clamp(220px, 72vw, 500px)",
          ...(imageStyle || {}),
        }}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );

  return (
    <section
      className="relative w-full py-12 md:py-20 px-4 sm:px-6 md:px-10"
      style={{ backgroundColor: "#fcf5eb" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div
          className={`flex flex-col ${imageOnRight ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16 items-center`}
        >
          {textBlock}
          {imageBlock}
        </div>
        {additionalContent && (
          <div className="mt-16">{additionalContent}</div>
        )}
      </div>
    </section>
  );
}
