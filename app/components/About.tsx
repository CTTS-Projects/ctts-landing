"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Target, ShieldCheck, Zap, ArrowRight } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Content Side */}
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider"
            >
              <Target size={14} /> Our Mission
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black text-white leading-tight"
            >
              Empowering the Next Generation of <span className="text-primary italic">Digital Excellence</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg md:text-xl leading-relaxed"
            >
              To bridge gaps in the tech and trading space by creating innovative AI
              technologies, robust cybersecurity solutions, and actionable digital currency
              trading insights through creative tech approaches.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="glass p-4 rounded-2xl flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="text-indigo-400" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">Secure Platforms</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">Advanced protection for every digital asset.</p>
                </div>
              </div>
              <div className="glass p-4 rounded-2xl flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0">
                  <Zap className="text-cyan-400" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">Fast Execution</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">High-performance tools for real-time results.</p>
                </div>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group flex items-center gap-2 text-white font-bold py-4 px-8 rounded-2xl glass hover:bg-white/10 transition-all"
            >
              Learn More About Our Vision
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative w-full aspect-square max-w-lg lg:max-w-none"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-[40px] blur-3xl animate-pulse" />
            <div className="relative h-full w-full glass rounded-[40px] border-white/5 overflow-hidden flex items-center justify-center p-12">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-64 h-64 rounded-full border-2 border-dashed border-primary/20 flex items-center justify-center"
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="w-48 h-48 rounded-full border-2 border-primary/40 flex items-center justify-center"
                >
                  <div className="w-16 h-16 bg-primary rounded-2xl shadow-2xl shadow-primary/50 flex items-center justify-center">
                    <Zap className="text-primary-foreground" size={32} />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About