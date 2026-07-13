"use client";
import { useScrollReveal } from "./useScrollReveal";

const photos = [
  { emoji: "🍔", label: "Classic Hub Burger", span: "col-span-2 row-span-2" },
  { emoji: "🥓", label: "Bacon Stack", span: "" },
  { emoji: "🍟", label: "Truffle Fries", span: "" },
  { emoji: "🥤", label: "Craft Lemonade", span: "" },
  { emoji: "🍰", label: "Brownie Sundae", span: "" },
  { emoji: "🧅", label: "Onion Rings", span: "col-span-2" },
];

const colors = [
  "from-orange-900/60 to-black",
  "from-red-900/60 to-black",
  "from-yellow-900/60 to-black",
  "from-blue-900/60 to-black",
  "from-purple-900/60 to-black",
  "from-green-900/60 to-black",
];

export default function Gallery() {
  const ref = useScrollReveal();

  return (
    <section id="gallery" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="section-hidden text-center mb-14">
          <span className="text-orange-500 font-semibold tracking-widest uppercase text-sm">Visual Feast</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Food <span className="text-gradient">Gallery</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">A glimpse into the delicious world of The Burger Hub.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
          {photos.map((p, i) => (
            <div
              key={p.label}
              className={`${p.span} relative rounded-2xl overflow-hidden bg-gradient-to-br ${colors[i]} border border-gray-800 hover:border-orange-500/50 group cursor-pointer transition-all hover:scale-[1.02]`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-6xl group-hover:scale-125 transition-transform duration-300">{p.emoji}</span>
                <span className="text-white font-semibold mt-3 text-sm opacity-0 group-hover:opacity-100 transition-opacity">{p.label}</span>
              </div>
              <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/10 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
