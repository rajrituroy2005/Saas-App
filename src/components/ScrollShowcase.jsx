import React, { useEffect, useRef, useState } from "react";

const ScrollShowcase = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 border-t border-zinc-800">
      <div
        ref={ref}
        className={`
          max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center
          transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
        `}
      >
        {/* Image */}
        <video
        src="public/videos/analytics.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="rounded-2xl shadow-xl pointer-events-none"
        />

        {/* Text */}
        <div className="space-y-6">
          <h2 className="text-4xl font-semibold">
            Insights that move with you
          </h2>
          <p className="text-zinc-400 text-lg">
            Smooth transitions and meaningful motion guide the user
            without overwhelming them.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ScrollShowcase;
