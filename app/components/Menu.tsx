"use client";
import { useState } from "react";
import { useScrollReveal } from "./useScrollReveal";

const categories = ["All", "Burgers", "Sides", "Drinks", "Desserts"];

const items = [
  { name: "The Classic Hub", price: "₹249", cat: "Burgers", desc: "Beef patty, cheddar, lettuce, tomato, pickles, special sauce", badge: "Bestseller" },
  { name: "Smoky BBQ Stack", price: "₹329", cat: "Burgers", desc: "Double smash patty, bacon, BBQ sauce, crispy onions, jalapeños", badge: "Spicy" },
  { name: "Mushroom Swiss", price: "₹299", cat: "Burgers", desc: "Beef patty, sautéed mushrooms, Swiss cheese, garlic aioli", badge: null },
  { name: "Crispy Chicken", price: "₹279", cat: "Burgers", desc: "Fried chicken breast, coleslaw, honey mustard, brioche bun", badge: "New" },
  { name: "Truffle Fries", price: "₹149", cat: "Sides", desc: "Hand-cut fries tossed in truffle oil and parmesan", badge: "Popular" },
  { name: "Onion Rings", price: "₹119", cat: "Sides", desc: "Beer-battered onion rings with chipotle dipping sauce", badge: null },
  { name: "Loaded Nachos", price: "₹179", cat: "Sides", desc: "Tortilla chips, cheese sauce, jalapeños, sour cream, guacamole", badge: null },
  { name: "Craft Lemonade", price: "₹99", cat: "Drinks", desc: "Fresh-squeezed lemonade with mint and a hint of ginger", badge: "Refreshing" },
  { name: "Milkshake", price: "₹149", cat: "Drinks", desc: "Thick creamy shakes in chocolate, vanilla, or strawberry", badge: null },
  { name: "Brownie Sundae", price: "₹169", cat: "Desserts", desc: "Warm chocolate brownie topped with vanilla ice cream and caramel", badge: "Must Try" },
  { name: "Cheesecake Slice", price: "₹129", cat: "Desserts", desc: "New York-style cheesecake with berry compote", badge: null },
  { name: "Veggie Delight", price: "₹239", cat: "Burgers", desc: "Black bean patty, avocado, roasted peppers, vegan mayo", badge: "Vegan" },
];

const badgeColors: Record<string, string> = {
  Bestseller: "bg-orange-500 text-white",
  Spicy: "bg-red-600 text-white",
  New: "bg-green-600 text-white",
  Popular: "bg-yellow-500 text-black",
  Refreshing: "bg-blue-500 text-white",
  "Must Try": "bg-purple-600 text-white",
  Vegan: "bg-emerald-600 text-white",
};

export default function Menu() {
  const [active, setActive] = useState("All");
  const ref = useScrollReveal();
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  return (
    <section id="menu" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="section-hidden text-center mb-14">
          <span className="text-orange-500 font-semibold tracking-widest uppercase text-sm">What We Serve</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our <span className="text-gradient">Menu</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">Crafted with passion, served with pride. Every item on our menu is made fresh to order.</p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${active === c ? "bg-orange-500 text-white scale-105" : "border border-gray-700 text-gray-400 hover:border-orange-500 hover:text-orange-500"}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div key={item.name} className="bg-gray-950 border border-gray-800 hover:border-orange-500/50 rounded-2xl p-6 transition-all hover:-translate-y-1 group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {item.cat === "Burgers" ? "🍔" : item.cat === "Sides" ? "🍟" : item.cat === "Drinks" ? "🥤" : "🍰"}
                </div>
                {item.badge && (
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${badgeColors[item.badge]}`}>{item.badge}</span>
                )}
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-orange-500 font-bold text-xl">{item.price}</span>
                <button className="bg-orange-500/20 hover:bg-orange-500 text-orange-500 hover:text-white text-sm font-semibold px-4 py-1.5 rounded-full transition-all">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
