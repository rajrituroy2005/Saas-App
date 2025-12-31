import React from "react";

const logos = [
  "/logos/google.svg",
  "/logos/microsoft.svg",
  "/logos/amazon.svg",
  "/logos/netflix.svg",
  "/logos/stripe.svg",
  "/logos/vercel.svg",
  "/logos/meta.svg",
  "/logos/spotify.svg",
];

const LogoFlow = () => {
  return (
    <section className="py-20 overflow-hidden border-t border-zinc-800">
      <div className="relative w-full">

        <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((src, i) => (
            <div
              key={i}
              className="flex items-center justify-center min-w-35"
            >
              {/* Slim rectangle */}
              <div className="h-12 flex object-contain items-center justify-center duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform hover:grayscale-0 hover:opacity-100 hover:scale-125">
                <img
                  src={src}
                  alt="company logo"
                  className="
                    h-20
                    object-contain
                    grayscale
                    opacity-60
                    transition-opacity
                    duration-300
                    will-change-transform
                    hover:grayscale-0
                    hover:opacity-100
                    hover:scale-125
                  "
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LogoFlow;
