"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { motion } from "framer-motion";
import { Bot, Zap, Brain, MessageSquare, Code, Workflow } from "lucide-react";

export default function AgentPage() {
  const capabilities = [
    {
      icon: <Brain className="w-6 h-6 text-indigo-500" />,
      title: "Contextual Understanding",
      description: "NexFlow Agent analyzes your entire codebase and project history to provide highly relevant solutions."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Real-time Assistance",
      description: "Get immediate feedback and code generation as you type, reducing development time by up to 40%."
    },
    {
      icon: <Workflow className="w-6 h-6 text-emerald-500" />,
      title: "Automated Workflows",
      description: "Delegate repetitive tasks like basic PR reviews, generating unit tests, and updating documentation."
    },
    {
      icon: <Code className="w-6 h-6 text-blue-500" />,
      title: "Multi-language Support",
      description: "Fluent in over 20 programming languages including TypeScript, Python, Rust, and Go."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-rose-500" />,
      title: "Natural Interface",
      description: "Ask complex architectural questions in plain English and receive detailed, structured explanations."
    },
    {
      icon: <Bot className="w-6 h-6 text-slate-500" />,
      title: "Continuous Learning",
      description: "The agent adapts to your team's specific coding style and conventions over time."
    }
  ];

  return (
    <main className="min-h-screen flex flex-col pt-20">
      <Header />
      
      {/* Hero Section for Agent */}
      <div className="relative overflow-hidden bg-slate-950 text-white pt-24 pb-32">
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8 text-primary-200 font-medium text-sm">
                    <Bot className="w-4 h-4" />
                    Introducing NexFlow AI Agent
                </div>
                <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight mb-8">
                    Your superhuman <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400">
                        coding companion.
                    </span>
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
                    Meet the AI agent designed specifically for elite engineering teams. It doesn&apos;t just write code—it understands your architecture, your goals, and your style.
                </p>
                <div className="flex justify-center gap-4">
                    <a href="/dashboard" className="px-8 py-4 rounded-full bg-primary-600 text-white font-bold hover:bg-primary-500 transition-colors shadow-lg shadow-primary-600/30">
                        Meet the Agent
                    </a>
                </div>
            </motion.div>
        </div>
      </div>

      {/* Capabilities Section */}
      <div className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Unmatched AI Capabilities</h2>
                  <p className="text-lg text-slate-600">Built on state-of-the-art LLMs, optimized specifically for software engineering.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {capabilities.map((cap, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-300 group"
                      >
                          <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                              {cap.icon}
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 mb-3">{cap.title}</h3>
                          <p className="text-slate-600 leading-relaxed">{cap.description}</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </div>

      <CTA />
      <Footer />
    </main>
  );
}
