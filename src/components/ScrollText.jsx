import React, { useEffect, useRef, useState } from "react";

const ScrollText = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.6 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 border-t border-zinc-800">
      <div
        ref={ref}
        className={`
          max-w-4xl mx-auto px-6 text-center
          transition-all duration-700
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        <h2 className="text-4xl font-bold mb-6">
          Your workflow, supercharged.
        </h2>

        <p className="text-lg text-zinc-400">
          Scroll-triggered experiences that feel alive,
          not static marketing pages.
        </p>
      </div>
    </section>
  );
};

export default ScrollText;
