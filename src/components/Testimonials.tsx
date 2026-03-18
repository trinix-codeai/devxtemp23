"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Emily Chen",
      role: "VP of Product, TechCorp",
      image: "https://i.pravatar.cc/150?img=32",
      quote:
        "NexFlow has completely transformed how our engineering and design teams collaborate. We've cut our product delivery time in half since switching.",
    },
    {
      name: "Marcus Johnson",
      role: "Founder, StartupX",
      image: "https://i.pravatar.cc/150?img=11",
      quote:
        "The simplest, most beautiful project management tool I've ever used. The onboarding was non-existent because it's so intuitive.",
    },
    {
      name: "Sarah Williams",
      role: "Lead Designer, Studio9",
      image: "https://i.pravatar.cc/150?img=47",
      quote:
        "We replaced three different tools with just NexFlow. Not only did we save money, but our team is happier and significantly more productive.",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">
            Testimonials
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">
            Loved by visionaries
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative"
            >
              <Quote className="w-12 h-12 text-primary-100 absolute top-6 right-6" />
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 text-lg mb-8 relative z-10 italic">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-bold text-slate-900">{t.name}</h5>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
