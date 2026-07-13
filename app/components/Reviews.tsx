"use client";
import { useScrollReveal } from "./useScrollReveal";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Sarah M.", role: "Food Blogger", rating: 5, text: "Absolutely the best burger I've ever had! The Smoky BBQ Stack is a masterpiece. The flavors are bold, the bun is perfectly toasted, and the service is top-notch.", avatar: "SM" },
  { name: "James K.", role: "Regular Customer", rating: 5, text: "Been coming here every week for 3 years. The Classic Hub never disappoints. Consistent quality, generous portions, and that special sauce is addictive!", avatar: "JK" },
  { name: "Priya R.", role: "Food Critic", rating: 5, text: "The Burger Hub sets the gold standard for gourmet burgers in the city. Fresh ingredients, creative combinations, and an atmosphere that makes you want to stay.", avatar: "PR" },
  { name: "Mike T.", role: "Local Guide", rating: 5, text: "Truffle fries alone are worth the visit. Paired with the Mushroom Swiss burger — pure heaven. This place deserves every award it has won.", avatar: "MT" },
  { name: "Emma L.", role: "Verified Customer", rating: 5, text: "The Veggie Delight surprised me! As a vegan, I rarely find options this satisfying. The black bean patty with avocado is incredible.", avatar: "EL" },
  { name: "David C.", role: "Food Enthusiast", rating: 5, text: "Came for a birthday dinner and the staff made it so special. The food was phenomenal and the ambiance is perfect for any occasion.", avatar: "DC" },
];

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="reviews" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="section-hidden text-center mb-14">
          <span className="text-orange-500 font-semibold tracking-widest uppercase text-sm">What People Say</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Customer <span className="text-gradient">Reviews</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-orange-500 fill-orange-500" />)}
            <span className="text-gray-400 ml-2">4.9/5 from 2,400+ reviews</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-gray-950 border border-gray-800 hover:border-orange-500/40 rounded-2xl p-6 transition-all hover:-translate-y-1 relative">
              <Quote className="text-orange-500/30 absolute top-4 right-4" size={40} />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {r.avatar}
                </div>
                <div>
                  <div className="text-white font-semibold">{r.name}</div>
                  <div className="text-gray-500 text-xs">{r.role}</div>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} className="text-orange-500 fill-orange-500" />)}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
