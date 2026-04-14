"use client"

import React from "react";
import { motion } from "framer-motion";
import { Building2, Cpu, Globe2, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: <Building2 className="text-blue-400" size={32} />,
    text: "Empowering 500+",
    subtext: "Global Businesses",
    delay: 0.1
  },
  {
    icon: <Cpu className="text-indigo-400" size={32} />,
    text: "AI & Cyber",
    subtext: "Innovative Solutions",
    delay: 0.2
  },
  {
    icon: <Globe2 className="text-cyan-400" size={32} />,
    text: "Expanding Impact",
    subtext: "Across Africa & Beyond",
    delay: 0.3
  }
];

const Stats = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4"
          >
            <Sparkles className="text-primary" size={20} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-6xl font-black text-white leading-tight"
          >
            Empowering Global Businesses, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 italic">Inspiring Global Innovation</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed"
          >
            CTTS equips entrepreneurs, traders, and tech enthusiasts with
            digital tools that redefine what’s possible — building a smarter, more
            secure future for all.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: item.delay }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-20 h-20 rounded-3xl glass flex items-center justify-center border-white/5 shadow-2xl">
                {item.icon}
              </div>
              <div>
                <div className="text-2xl font-black text-white">{item.text}</div>
                <div className="text-slate-500 font-medium">{item.subtext}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-10 md:p-16 rounded-[40px] border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative space-y-8 text-center md:text-left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl md:text-4xl font-black text-white">Our vision goes beyond borders</h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  We aim to advance the world’s digital strength on a global scale. By nurturing local talent,
                  building sustainable systems, and promoting secure digital trade, CTTS is positioning
                  the global world as a driving force in the global tech ecosystem.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-6 rounded-3xl border-white/5 text-center">
                  <div className="text-3xl font-black text-primary mb-1">2026</div>
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Vision Year</div>
                </div>
                <div className="glass p-6 rounded-3xl border-white/5 text-center">
                  <div className="text-3xl font-black text-indigo-400 mb-1">Global</div>
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Reach</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
