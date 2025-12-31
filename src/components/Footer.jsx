import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-zinc-400">
        
        <p>© 2025 SaaSFlow. All rights reserved.</p>
        <p>Made By Rituraj</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
