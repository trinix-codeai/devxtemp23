"use client";

import { motion } from "framer-motion";
import { Zap, Users, ShieldCheck, TrendingUp, Plug, Bot } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Experience zero latency. Our platform is optimized for speed, so your team never has to wait on loaders again.",
      color: "text-blue-600 bg-blue-100",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Real-time Collab",
      description: "Work together on the same canvas. See who's doing what in real-time, just like being in the same room.",
      color: "text-primary-600 bg-primary-100",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Bank-grade Security",
      description: "Your data is yours. We use end-to-end encryption and SOC2 compliance to ensure total privacy.",
      color: "text-purple-600 bg-purple-100",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Advanced Analytics",
      description: "Understand your metrics with gorgeous, easy-to-read charts that give actionable insights instantly.",
      color: "text-amber-600 bg-amber-100",
    },
    {
      icon: <Plug className="w-8 h-8" />,
      title: "500+ Integrations",
      description: "Connect with the tools you already use. Slack, Jira, GitHub, Figma, and hundreds more play nicely here.",
      color: "text-rose-600 bg-rose-100",
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "AI Powered Automation",
      description: "Let our AI handle the repetitive tasks so your team can focus on the creative, high-impact work.",
      color: "text-emerald-600 bg-emerald-100",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">
            Powerfully Simple
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">
            Everything you need to scale perfectly
          </h3>
          <p className="text-lg text-slate-600">
            Built for speed and designed for beauty. NexFlow gives you the tools
            to manage your entire workflow without the clutter.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-2 transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
