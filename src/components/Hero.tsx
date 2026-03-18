"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute md:-bottom-32 md:left-1/3 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Introducing NexFlow v2.0
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-slate-900 leading-[1.1] mb-6"
          >
            Transform the Way Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">
              Team Works & Wins.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            A powerful, seamless solution that helps teams collaborate better, eliminate bottlenecks, and launch projects faster. No friction, just pure productivity.
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4"
          >
            <a
              href="/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white bg-slate-900 hover:bg-primary-600 shadow-xl shadow-slate-900/20 hover:shadow-primary-600/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Lock className="w-5 h-5 text-primary-600" />
              Sign in to Dashboard
            </a>
          </motion.div>
          <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.5, delay: 0.4 }}
             className="text-sm text-slate-500"
          >
            No credit card required • 14-day free trial • Cancel anytime
          </motion.p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7, delay: 0.5 }}
           className="mt-16 md:mt-24 relative max-w-5xl mx-auto"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-blue-500 rounded-[2rem] blur opacity-20"></div>
          <div className="relative bg-white rounded-2xl md:rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 glass-card">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="ml-4 bg-white px-3 py-1 rounded text-xs text-slate-400 border border-slate-200 flex-1 max-w-sm flex items-center gap-2">
                <Lock className="w-3 h-3 text-slate-300" />
                app.nexflow.io/dashboard
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50 group">
              <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                alt="App Dashboard Preview"
                className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute top-0 left-0 w-64 h-full bg-white/95 border-r border-slate-200 p-6 hidden md:block">
                <div className="w-3/4 h-4 bg-slate-200 rounded mb-8"></div>
                <div className="space-y-4">
                  <div className="w-full h-8 bg-slate-100 rounded"></div>
                  <div className="w-5/6 h-8 bg-slate-50 rounded"></div>
                  <div className="w-full h-8 bg-slate-50 rounded"></div>
                </div>
              </div>
              <div className="absolute top-8 left-8 md:left-72 right-8 bottom-8">
                <div className="w-1/3 h-8 bg-white/80 rounded-lg backdrop-blur-sm mb-6 shadow-sm"></div>
                <div className="grid grid-cols-3 gap-6 mb-6">
                  <div className="h-32 bg-white/80 rounded-xl backdrop-blur-sm shadow-sm"></div>
                  <div className="h-32 bg-white/80 rounded-xl backdrop-blur-sm shadow-sm"></div>
                  <div className="h-32 bg-white/80 rounded-xl backdrop-blur-sm shadow-sm"></div>
                </div>
                <div className="w-full h-64 bg-white/80 rounded-xl backdrop-blur-sm shadow-sm"></div>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex absolute -right-8 top-1/3 bg-white p-4 rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 items-center gap-4 animate-float">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Task Completed</p>
              <p className="text-xs text-slate-500">Just now</p>
            </div>
          </div>
          
          <div className="hidden md:flex absolute -left-8 bottom-1/4 bg-white p-4 rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 items-center gap-4 animate-float" style={{ animationDelay: "2s" }}>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.pravatar.cc/100?img=5" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Sarah joined</p>
              <p className="text-xs text-slate-500">Design Team</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
