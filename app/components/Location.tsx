"use client";
import { useScrollReveal } from "./useScrollReveal";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

const hours = [
  { day: "Monday – Thursday", time: "11:00 AM – 10:00 PM" },
  { day: "Friday – Saturday", time: "11:00 AM – 12:00 AM" },
  { day: "Sunday", time: "12:00 PM – 9:00 PM" },
];

export default function Location() {
  const ref = useScrollReveal();

  return (
    <section id="location" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="section-hidden text-center mb-14">
          <span className="text-orange-500 font-semibold tracking-widest uppercase text-sm">Find Us</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our <span className="text-gradient">Location</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-gray-800 h-80 lg:h-full min-h-[320px] bg-gray-900 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-black border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-orange-500" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Address</h3>
                  <p className="text-gray-400">123 Burger Street, Koramangala<br />Bengaluru, Karnataka 560034</p>
                </div>
              </div>
            </div>

            <div className="bg-black border border-gray-800 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-orange-500" size={20} />
                </div>
                <div className="w-full">
                  <h3 className="text-white font-bold mb-3">Opening Hours</h3>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-gray-400">{h.day}</span>
                        <span className="text-orange-400 font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a href="tel:+919876543210" className="bg-black border border-gray-800 hover:border-orange-500/50 rounded-2xl p-5 flex items-center gap-3 transition-all group">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center group-hover:bg-orange-500/30 transition-colors">
                  <Phone className="text-orange-500" size={18} />
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Call Us</div>
                  <div className="text-white text-sm font-semibold">+91 98765 43210</div>
                </div>
              </a>
              <a href="mailto:hello@burgerhub.com" className="bg-black border border-gray-800 hover:border-orange-500/50 rounded-2xl p-5 flex items-center gap-3 transition-all group">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center group-hover:bg-orange-500/30 transition-colors">
                  <Mail className="text-orange-500" size={18} />
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Email Us</div>
                  <div className="text-white text-sm font-semibold">hello@burgerhub.com</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
