"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";

function Counter({ target, suffix = "", duration = 2 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = target / (duration * 60);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  // Format to 1 decimal place if the target is a float
  const isFloat = target % 1 !== 0;
  const displayValue = isFloat ? count.toFixed(1) : Math.floor(count);

  return (
    <span ref={ref}>
      {displayValue}
      <span className="text-primary-400">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-400 via-slate-900 to-slate-900"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
              <Counter target={99.9} suffix="%" />
            </p>
            <p className="text-slate-400 font-medium tracking-wide uppercase text-xs md:text-sm">
              Uptime SLA
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
              <Counter target={2.5} suffix="M" />
            </p>
            <p className="text-slate-400 font-medium tracking-wide uppercase text-xs md:text-sm">
              Active Users
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
              <Counter target={10} suffix="x" />
            </p>
            <p className="text-slate-400 font-medium tracking-wide uppercase text-xs md:text-sm">
              Faster Delivery
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
              <Counter target={500} suffix="+" />
            </p>
            <p className="text-slate-400 font-medium tracking-wide uppercase text-xs md:text-sm">
              Integrations
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
