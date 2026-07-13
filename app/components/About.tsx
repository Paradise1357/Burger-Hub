"use client";
import { useScrollReveal } from "./useScrollReveal";
import { Flame, Award, Leaf, Clock } from "lucide-react";

const features = [
  { icon: Flame, title: "Flame Grilled", desc: "Every patty is flame-grilled to perfection for that authentic smoky flavor." },
  { icon: Leaf, title: "Fresh Ingredients", desc: "Locally sourced, farm-fresh ingredients in every single burger we craft." },
  { icon: Award, title: "Award Winning", desc: "Recognized as the city's best burger joint for 5 consecutive years." },
  { icon: Clock, title: "Made to Order", desc: "Each burger is freshly prepared the moment you place your order." },
];

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="section-hidden grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-orange-500 font-semibold tracking-widest uppercase text-sm">Our Story</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              More Than Just a <span className="text-gradient">Burger</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Founded in 2009, The Burger Hub was born from a simple obsession — creating the perfect burger. We believe great food brings people together, and every meal should be an experience worth remembering.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              From our signature smash burgers to gourmet creations, we use only the finest cuts of beef, freshly baked buns, and house-made sauces that keep our guests coming back for more.
            </p>
            <button
              onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-full font-semibold transition-all hover:scale-105"
            >
              View Our Menu
            </button>
          </div>

          {/* Right - Feature cards */}
          <div className="grid grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-black border border-gray-800 hover:border-orange-500/50 rounded-2xl p-6 transition-all hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors">
                  <Icon className="text-orange-500" size={22} />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
