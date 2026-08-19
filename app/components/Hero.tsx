"use client"

import Image from 'next/image'
import React, { useState } from 'react'
import { Montserrat } from 'next/font/google'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight, Sparkles, Shield, Cpu, ExternalLink } from 'lucide-react'

const montserrat = Montserrat({
  weight: ['700', '800', '900'],
  subsets: ['latin'],
})

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Contact', href: '#contact' },
  ]

  const startEmail = 'mailto:official@ctts.io?subject=Getting%20Started%20with%20CTTS'

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Decorative Orbs with Floating Motion */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px]"
      />

      <nav className="w-full flex items-center justify-between px-6 md:px-12 py-6 relative z-50">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tighter text-white">CTTS</span>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-8 glass px-8 py-3 rounded-full"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:block"
        >
          <a
            href={startEmail}
            className="inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-primary/20"
          >
            Get Started
          </a>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-2 glass rounded-lg"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass p-6 rounded-2xl z-40 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-semibold text-slate-300 py-2 border-b border-white/5"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href={startEmail}
              onClick={() => setIsMenuOpen(false)}
              className="bg-primary text-primary-foreground w-full py-4 rounded-xl font-bold mt-2 text-center"
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: 1,
            y: [0, -5, 0],
          }}
          transition={{
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="mb-8 inline-flex items-center gap-2 px-5 py-2 rounded-full glass border-primary/20 text-primary text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]"
        >
          <Sparkles size={14} className="animate-pulse" />
          The Future of Digital Enterprise
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className={`text-4xl md:text-7xl lg:text-9xl font-black leading-[1.05] tracking-tight max-w-6xl mb-10 ${montserrat.className}`}
        >
          Bridging Tech & <br className="hidden lg:block" />
          <motion.span
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-cyan-400 bg-[length:200%_auto]"
          >
            Trading
          </motion.span> with Intelligent Insights
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-slate-400 text-lg md:text-2xl max-w-3xl mb-14 leading-relaxed font-medium"
        >
          Empowering Global businesses and industries through creative AI solutions, robust cybersecurity, and strategic digital currency insights.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
        >
          <motion.a
            href={startEmail}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="bg-primary text-primary-foreground h-20 px-12 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-primary/30"
          >
            Get Started <ArrowRight size={24} />
          </motion.a>
          <motion.button
            onClick={() => scrollTo('#services')}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.08)", y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="glass h-20 px-12 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-colors"
          >
            Explore Solutions <ExternalLink size={24} className="text-slate-500" />
          </motion.button>
        </motion.div>

        {/* Feature Pill Indicators with stagger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-24 flex flex-wrap justify-center gap-10"
        >
          {[
            { icon: Cpu, text: "AI-Powered", color: "text-blue-500" },
            { icon: Shield, text: "Enterprise Security", color: "text-indigo-500" },
            { icon: Sparkles, text: "Digital Trading", color: "text-cyan-500" }
          ].map((feature, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
              className="flex items-center gap-3 text-slate-400 text-sm md:text-base font-bold tracking-wide"
            >
              <feature.icon size={20} className={feature.color} /> {feature.text}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
