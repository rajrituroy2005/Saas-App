import React from "react";

const features = [
  {
    title: "Lightning Fast",
    desc: "Optimized performance with modern architecture.",
  },
  {
    title: "Secure by Default",
    desc: "Enterprise-grade security baked in.",
  },
  {
    title: "Developer Friendly",
    desc: "APIs, docs, and DX you’ll actually enjoy.",
  },
];

const Features = () => {
  return (
    <section className="py-24 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 fade-in">

        <h2 className="text-3xl font-semibold text-center mb-14">
          Why teams choose SaaSFlow
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-8 opacity-60  rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform transition hover:scale-110 cursor-pointer hover:opacity-100"
            >
              <h3 className="text-xl font-medium mb-3">{f.title}</h3>
              <p className="text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
