"use client"

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, Globe } from "lucide-react";

const Business = () => {
  return (
    <section id="solutions" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full relative"
          >
            <div className="aspect-square glass rounded-[40px] relative overflow-hidden p-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-primary/10 to-transparent" />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 10, repeat: Infinity }}
                className="w-full h-full border border-white/10 rounded-[32px] bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-6"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center animate-bounce">
                    <TrendingUp className="text-blue-400" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center animate-bounce delay-100">
                    <Users className="text-indigo-400" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center animate-bounce delay-200">
                    <Globe className="text-cyan-400" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-white font-bold text-2xl tracking-tight">Market Growth</div>
                  <div className="text-slate-500 text-sm italic">+145% Digital Adoption</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Section */}
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider"
            >
              Business Strategy
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black text-white leading-tight"
            >
              Culturally Tailored <span className="text-indigo-400">Tech Innovation</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg md:text-xl leading-relaxed"
            >
              CTTS is a tech and trading firm specializing in AI automation, cybersecurity,
              and digital currency trading insights. We address Nigeria&apos;s high demand for
              innovative tech amid rapid digital adoption.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <div className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                </div>
                <p className="text-slate-300 font-medium">Targeting SMEs, Fintechs, and Retail Investors</p>
              </div>
              <div className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-indigo-400" />
                </div>
                <p className="text-slate-300 font-medium">Blending technology with local insights</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Business;
