"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Menu", "Gallery", "Reviews", "Location", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md shadow-lg shadow-orange-500/10" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <button onClick={() => handleNav("home")} className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
          <span className="text-white">The </span>
          <span className="text-orange-500">Burger Hub</span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <button onClick={() => handleNav(l)} className="text-gray-300 hover:text-orange-500 transition-colors text-sm font-medium tracking-wide">
                {l}
              </button>
            </li>
          ))}
        </ul>

        <button onClick={() => handleNav("contact")} className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105">
          Reserve a Table
        </button>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black/98 backdrop-blur-md border-t border-orange-500/20">
          {links.map((l) => (
            <button key={l} onClick={() => handleNav(l)} className="block w-full text-left px-6 py-3 text-gray-300 hover:text-orange-500 hover:bg-orange-500/10 transition-colors">
              {l}
            </button>
          ))}
          <div className="px-6 py-4">
            <button onClick={() => handleNav("contact")} className="w-full bg-orange-500 text-white py-2 rounded-full font-semibold">
              Reserve a Table
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
