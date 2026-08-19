"use client"

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Shield, BarChart3, ChevronRight } from "lucide-react";
import Modal from "./Modal";

const services = [
  {
    title: "AI Technologies",
    description: "Creative AI tools for problem solving & innovation.",
    detail: "Smart tools that help businesses analyze, automate, and innovate faster than ever.",
    icon: <Cpu size={24} className="text-blue-400" />,
    color: "from-blue-600/20 to-blue-400/10",
    borderColor: "group-hover:border-blue-500/50",
    points: [
      "Custom AI models tuned to your business workflows and data.",
      "Intelligent automation that removes repetitive manual work.",
      "Predictive analytics for faster, more confident decisions.",
    ],
  },
  {
    title: "Cybersecurity",
    description: "Adaptive systems ensuring digital safety.",
    detail: "Advanced protection frameworks tailored for individuals, startups, and enterprises.",
    icon: <Shield size={24} className="text-indigo-400" />,
    color: "from-indigo-600/20 to-indigo-400/10",
    borderColor: "group-hover:border-indigo-500/50",
    points: [
      "Continuous threat monitoring and rapid incident response.",
      "Security frameworks that scale from startups to enterprises.",
      "Protection for every digital asset, endpoint, and transaction.",
    ],
  },
  {
    title: "Crypto & Digital Trading",
    description: "Actionable analytics for smarter decisions.",
    detail: "Actionable data and analytics that simplify trading and support informed financial decisions.",
    icon: <BarChart3 size={24} className="text-cyan-400" />,
    color: "from-cyan-600/20 to-cyan-400/10",
    borderColor: "group-hover:border-cyan-500/50",
    points: [
      "Real-time market analytics distilled into clear signals.",
      "Risk-aware insights for smarter entry and exit decisions.",
      "Tools built for both retail investors and institutions.",
    ],
  }
];

const Services = () => {
  const [active, setActive] = useState<number | null>(null);
  const service = active !== null ? services[active] : null;

  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Innovative Solutions for the <span className="text-primary italic">Digital Future</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            At CTTS, we design technology that empowers progress — from
            intelligent AI systems to adaptive cybersecurity and strategic digital
            trading tools.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative glass p-8 rounded-[32px] border-white/5 transition-all duration-300 ${service.borderColor}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-[32px]`} />

              <div className="relative space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 font-medium text-sm">
                    {service.description}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {service.detail}
                  </p>
                </div>

                <button
                  onClick={() => setActive(index)}
                  className="pt-4 flex items-center gap-2 text-primary font-bold text-sm cursor-pointer group/link"
                >
                  Learn More
                  <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        open={service !== null}
        onClose={() => setActive(null)}
        eyebrow="Our Services"
        title={service?.title ?? ""}
        icon={service?.icon}
      >
        {service && (
          <>
            <p>{service.detail}</p>
            <ul className="space-y-3">
              {service.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-slate-300">{point}</span>
                </li>
              ))}
            </ul>
            <a
              href="mailto:official@ctts.io?subject=Enquiry%20about%20CTTS%20Services"
              className="inline-flex items-center gap-2 mt-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Talk to our team
              <ChevronRight size={16} />
            </a>
          </>
        )}
      </Modal>
    </section>
  );
};

export default Services;
