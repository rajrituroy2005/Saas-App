import React from "react";

const Hero = () => {
  return (
    <section className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 text-center fade-in">

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Build faster with
          <span className="block bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            modern SaaS infrastructure
          </span>
        </h1>

        <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto">
          SaaSFlow helps teams ship products faster with scalable, secure,
          and developer-friendly tools.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition font-medium">
            Start Free Trial
          </button>
          <button className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-zinc-500 transition">
            View Demo
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;
