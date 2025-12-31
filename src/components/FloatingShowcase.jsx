import React from "react";

const FloatingShowcase = () => {
  return (
    <section className="py-32 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div className="space-y-6">
          <h2 className="text-4xl font-semibold">
            Designed for modern teams
          </h2>
          <p className="text-zinc-400 text-lg">
            Everything feels responsive, intentional, and fast —
            exactly how modern SaaS products should feel.
          </p>
        </div>

        {/* Floating video */}
        <div className="relative">
          <video
            src="/public/videos/dashboard.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="
              rounded-2xl
              shadow-2xl
              animate-float
              pointer-events-none
            "
          />
        </div>

      </div>
    </section>
  );
};

export default FloatingShowcase;
