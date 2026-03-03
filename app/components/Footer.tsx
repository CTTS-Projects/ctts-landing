"use client"

import React from "react";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative pt-24 pb-12 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm -z-10" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Image src="/logo.svg" alt="Logo" width={24} height={24} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">CTTS</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Bridging the gap in Tech & Trading with AI, Cybersecurity, and Digital Insights. Empowering Nigerian excellence on a global scale.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, color: '#38bdf8' }}
                  className="w-10 h-10 rounded-full glass border-white/5 flex items-center justify-center text-slate-400 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {['Services', 'About Us', 'Solutions', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-500 text-sm">
                <MapPin size={18} className="text-primary shrink-0" />
                Lagos, Nigeria
              </li>
              <li className="flex gap-3 text-slate-500 text-sm">
                <Phone size={18} className="text-primary shrink-0" />
                +234 (0) 123 456 789
              </li>
              <li className="flex gap-3 text-slate-500 text-sm">
                <Mail size={18} className="text-primary shrink-0" />
                contact@ctts.tech
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Newsletter</h4>
            <p className="text-slate-500 text-sm">Get the latest insights on AI and digital trading.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="email@address.com"
                className="w-full h-12 glass border-white/5 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 bg-primary text-primary-foreground rounded-lg font-bold text-xs hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} CTTS. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
