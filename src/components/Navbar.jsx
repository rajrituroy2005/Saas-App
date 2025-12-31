import React from "react";

const Navbar = () => {
  return (
    <div className="fixed top-4 w-full z-50 flex justify-center">
      <nav className="
        w-[90%] md:w-[80%] lg:w-[80%]
        bg-zinc-900/80 backdrop-blur
        border border-zinc-800
        rounded-3xl
        px-6 py-3
        flex items-center justify-between
      ">
        {/* Logo */}
        <div className="text-lg font-semibold tracking-tight cursor-pointer ">
            <a href="/">
          Roy<span className="text-blue-500"> Productions</span>
          </a>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-sm">
          {["Product", "Pricing", "Docs", "Company"].map(link => (
            <a
              key={link}
              href="#"
              className="
                text-zinc-400
                transition
                hover:text-white
                hover:scale-110
              "
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button className="
          px-4 py-2
          rounded-xl
          bg-blue-600
          hover:bg-blue-500
          transition
          font-medium
        ">
          Get Started
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
