"use client";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.15)_0%,transparent_70%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="animate-fade-in inline-block bg-orange-500/20 border border-orange-500/40 text-orange-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Premium Burgers & Grill
        </div>

        <h1 className="animate-fade-up text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          Taste the <span className="text-gradient">Difference</span>
        </h1>

        <p className="animate-fade-up delay-200 text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Handcrafted burgers made with premium ingredients, bold flavors, and a passion for perfection. Every bite tells a story.
        </p>

        <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 orange-glow"
          >
            Explore Menu
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
          >
            Reserve a Table
          </button>
        </div>

        <div className="animate-fade-up delay-500 flex justify-center gap-12 mt-16 text-center">
          {[["500+", "Menu Items"], ["10K+", "Happy Customers"], ["15+", "Years Experience"]].map(([num, label]) => (
            <div key={label}>
              <div className="text-3xl font-bold text-orange-500">{num}</div>
              <div className="text-gray-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-orange-500 animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
