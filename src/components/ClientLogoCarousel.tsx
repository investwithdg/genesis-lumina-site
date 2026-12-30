import React from "react";

interface PartnerLogo {
  src: string;
  alt: string;
  href?: string;
}

/**
 * Deduplicated partner logo roster.
 * Add or update `href` on any entry below to make that partner logo clickable.
 */
const partnerLogos: PartnerLogo[] = [
  {
    src: "/lovable-uploads/1374b12d-98d6-4085-80b1-6caa30980a00.png",
    alt: "P30",
    href: "https://p30indy.com",
  },
  {
    src: "/lovable-uploads/b6b23e00-ae9c-4c92-b64e-6247fbda79e3.png",
    alt: "SilverFoxx Media",
    href: "https://www.silverfoxxmedia.com",
  },
  {
    src: "/lovable-uploads/8491cddc-cccc-4483-bac8-4f3323af474d.png",
    alt: "BBEI",
    // href: "",
  },
  {
    src: "/lovable-uploads/63105e36-3748-420e-bdbf-d540ce0315e8.png",
    alt: "Boot Real Estate Camp",
    // href: "",
  },
  {
    src: "/lovable-uploads/fdf8d614-18c8-4ee0-80ca-9e24682a84a6.png",
    alt: "Real Estate Partner",
    // href: "",
  },
];

const ClientLogoCarousel = () => {
  // Repeat 4x so the -50% infinite loop fills ultrawide screens with zero gap
  const track = [...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <div className="w-full overflow-hidden">
      <div className="flex animate-scroll w-max">
        {track.map((logo, index) => {
          const img = (
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-14 md:h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300"
            />
          );

          return (
            <div
              key={`${logo.alt}-${index}`}
              className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center"
              style={{ minWidth: "160px" }}
            >
              {logo.href ? (
                <a
                  href={logo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Visit ${logo.alt}`}
                  aria-label={`Visit ${logo.alt}`}
                  className="inline-flex items-center justify-center transition-transform duration-300 hover:scale-105"
                >
                  {img}
                </a>
              ) : (
                img
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ClientLogoCarousel;
