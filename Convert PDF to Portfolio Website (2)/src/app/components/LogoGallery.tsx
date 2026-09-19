import imgEllipse1 from "../../imports/Group10/0d90911ee12577fa3f0f16670f17e2131dc09ad4.png";
import imgEllipse3 from "../../imports/Group10/2416703d0bedc53af439a45c33d113cbaa7278f5.png";
import imgEllipse5 from "../../imports/Group10/00b6709abd611f209746d5473164b3ac90f80012.png";
import imgEllipse7 from "../../imports/Group10/fb5137c84737dbdf7075e39b483c3f55be18ed4f.png";
import imgEllipse15 from "../../imports/Group10/5625617a9a6087b35f61f0df14e98bc8794eccdd.png";
import imgEllipse16 from "../../imports/Group10/f3c05b6e34358a609ae5cc7ae1fab9bd1d1e3420.png";
import imgEllipse17 from "../../imports/Group10/611f49f317f57fc212961f4f3cab385f0982b36c.png";
import imgEllipse18 from "../../imports/Group10/d5e74f9aa60cbd3758c9a767b808cd9e5a8caf99.png";

// Each row: pair of images (inner circle + outer frame)
const logos = [
  { id: "logo-1", img: imgEllipse1, alt: "Logo 1" },
  { id: "logo-2", img: imgEllipse3, alt: "Logo 2" },
  { id: "logo-3", img: imgEllipse5, alt: "Logo 3" },
  { id: "logo-4", img: imgEllipse7, alt: "Logo 4" },
  { id: "logo-5", img: imgEllipse15, alt: "Logo 5" },
  { id: "logo-6", img: imgEllipse16, alt: "Logo 6" },
  { id: "logo-7", img: imgEllipse17, alt: "Logo 7" },
  { id: "logo-8", img: imgEllipse18, alt: "Logo 8" },
];

export function LogoGallery() {
  return (
    <section
      className="relative w-full py-20 px-6 md:px-10"
      style={{ backgroundColor: "#fcf5eb" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 md:gap-8 justify-items-center">
          {logos.map((logo) => (
            <LogoItem key={logo.id} img={logo.img} alt={logo.alt} />
          ))}
        </div>

        {/* Add more logos hint */}
        <p
          className="text-center mt-12 opacity-40"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            color: "#c53771",
          }}
        >
          Add more logos to the gallery by updating the LogoGallery component
        </p>
      </div>
    </section>
  );
}

function LogoItem({ img, alt }: { img: string; alt: string }) {
  return (
    <div
      className="relative overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
      style={{ width: "220px", height: "220px", borderRadius: "50%" }}
    >
      <img
        src={img}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
