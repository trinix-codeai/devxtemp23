"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hexagon, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 py-4 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] py-3"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center text-white shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform duration-300">
              <Hexagon className="fill-current w-6 h-6" />
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight text-slate-900 group-hover:text-primary-600 transition-colors duration-300">
              NexFlow
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/agent" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              AI Agent
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              Pricing
            </Link>
            <Link href="/faq" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-slate-900 hover:bg-primary-600 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-slate-600 hover:text-primary-600 focus:outline-none p-2"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 md:hidden flex flex-col pt-24 px-6 pb-6 h-screen"
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-slate-600 hover:text-primary-600 p-2"
            >
              <X className="w-8 h-8" />
            </button>
            <nav className="flex flex-col space-y-6 text-center text-lg font-heading font-semibold text-slate-800">
              <Link
                href="/agent"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-medium text-slate-800 hover:text-primary-600 transition-colors"
              >
                AI Agent
              </Link>
              <Link
                href="/pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-medium text-slate-800 hover:text-primary-600 transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-medium text-slate-800 hover:text-primary-600 transition-colors"
              >
                FAQ
              </Link>
            </nav>
            <div className="mt-auto flex flex-col space-y-4">
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-3 text-center rounded-xl border border-slate-200 text-slate-800 font-medium hover:bg-slate-50 transition-colors">
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 text-center rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 shadow-lg shadow-primary-600/30 transition-all"
              >
                Get Started Free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
