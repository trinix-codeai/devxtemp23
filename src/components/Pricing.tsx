"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started.",
      price: "$19",
      period: "/user/mo",
      features: ["Up to 10 users", "Basic analytics", "5GB storage", "Community support"],
      buttonText: "Start Free Trial",
      isPopular: false,
    },
    {
      name: "Professional",
      description: "Ideal for growing companies.",
      price: "$49",
      period: "/user/mo",
      features: [
        "Unlimited users",
        "Advanced reporting",
        "100GB storage",
        "Priority 24/7 support",
        "Custom integrations",
      ],
      buttonText: "Start Free Trial",
      isPopular: true,
    },
    {
      name: "Enterprise",
      description: "For large scale organizations.",
      price: "Custom",
      period: "",
      features: [
        "Everything in Professional",
        "Dedicated success manager",
        "Unlimited storage",
        "SSO & Advance Security",
        "Custom SLA",
      ],
      buttonText: "Contact Sales",
      isPopular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">
            Pricing
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">
            Simple, transparent pricing
          </h3>
          <p className="text-lg text-slate-600 mb-8">
            Choose the plan that&apos;s right for your team. All plans include a
            14-day free trial.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className="text-sm font-medium text-slate-900">Monthly</span>
            <button className="w-14 h-8 bg-primary-600 rounded-full relative focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-inner">
              <span className="absolute right-1 top-1 bg-white w-6 h-6 rounded-full shadow transition-transform transform -translate-x-6"></span>
            </button>
            <span className="text-sm font-medium text-slate-500">
              Annually{" "}
              <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-bold">
                -20%
              </span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-3xl p-8 border ${
                plan.isPopular
                  ? "bg-slate-900 border-slate-800 shadow-2xl shadow-primary-900/20 transform md:-translate-y-4 relative text-white"
                  : "bg-white border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-lg transition-all duration-300"
              } flex flex-col`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 inset-x-0 flex justify-center -translate-y-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-blue-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              <h4 className={`text-xl font-bold mb-2 ${!plan.isPopular && "text-slate-900"}`}>
                {plan.name}
              </h4>
              <p className={`text-sm mb-6 ${plan.isPopular ? "text-slate-400" : "text-slate-500"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-4xl font-extrabold ${!plan.isPopular && "text-slate-900"}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={plan.isPopular ? "text-slate-400" : "text-slate-500"}>
                    {plan.period}
                  </span>
                )}
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className={`flex items-start gap-3 ${plan.isPopular ? "text-slate-200" : "text-slate-600"}`}>
                    <Check
                      className={`w-5 h-5 shrink-0 mt-0.5 ${plan.isPopular ? "text-primary-400" : "text-primary-500"}`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`w-full py-3 px-4 rounded-xl font-semibold text-center transition-all ${
                  plan.isPopular
                    ? "bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-600/30 hover:-translate-y-0.5"
                    : "border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900"
                }`}
              >
                {plan.buttonText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
