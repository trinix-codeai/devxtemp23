"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Team collaborating"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm border border-white/50 flex items-center justify-center text-white hover:bg-white hover:text-primary-600 hover:scale-110 transition-all duration-300 shadow-xl group/btn">
                  <Play className="w-8 h-8 fill-current ml-1 group-hover/btn:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">
              Workflow
            </h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">
              From chaos to clarity in 3 steps
            </h3>
            <p className="text-lg text-slate-600 mb-10">
              We&apos;ve stripped away the complexity. Transforming your team&apos;s
              productivity is easier than setting up a coffee machine.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center shadow-lg">
                    1
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">
                    Connect Your Tools
                  </h4>
                  <p className="text-slate-600">
                    Sync with your current tech stack in one click. We import
                    your data securely so you start exactly where you left off.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary-600 text-white font-bold flex items-center justify-center shadow-lg shadow-primary-500/30">
                    2
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">
                    Automate Workflows
                  </h4>
                  <p className="text-slate-600">
                    Use our visual builder to set up rules. When X happens, do
                    Y. Sit back while the app handles the busywork.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-slate-200 text-slate-800 font-bold flex items-center justify-center shadow-sm">
                    3
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">
                    Scale and Win
                  </h4>
                  <p className="text-slate-600">
                    Watch your velocity skyrocket. Use built-in analytics to
                    identify bottlenecks and celebrate team wins.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
