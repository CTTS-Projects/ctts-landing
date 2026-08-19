"use client"

import React, { useState } from "react";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Linkedin, Github, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Modal from "./Modal";

const CONTACT_EMAIL = "official@ctts.io";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { Icon: Twitter, label: "X", href: "https://x.com/cttshq" },
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/cttshq/" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/cttshq" },
  { Icon: Github, label: "GitHub", href: "https://github.com/cttshq" },
  { Icon: Facebook, label: "Facebook", href: "https://facebook.com/cttshq" },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [legal, setLegal] = useState<null | "privacy" | "terms">(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 px-6 overflow-hidden">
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
              Bridging the gap in Tech & Trading with AI, Cybersecurity, and Digital Insights. Empowering Global excellence on a global scale.
            </p>
            <div className="flex gap-4">
              {socials.map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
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
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">
                    {link.label}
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
                Victoria Island
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex gap-3 text-slate-500 text-sm hover:text-primary transition-colors">
                  <Mail size={18} className="text-primary shrink-0" />
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Newsletter</h4>
            <p className="text-slate-500 text-sm">Get the latest insights on AI and digital trading.</p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass border-primary/20 rounded-xl px-4 py-3 text-sm text-primary font-semibold"
              >
                Thanks for subscribing! We&apos;ll be in touch.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@address.com"
                  className="w-full h-12 glass border-white/5 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-4 bg-primary text-primary-foreground rounded-lg font-bold text-xs hover:opacity-90 transition-opacity"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} CTTS. All rights reserved.
          </p>
          <div className="flex gap-8">
            <button onClick={() => setLegal("privacy")} className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Privacy Policy</button>
            <button onClick={() => setLegal("terms")} className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>

      <Modal
        open={legal === "privacy"}
        onClose={() => setLegal(null)}
        eyebrow="Legal"
        title="Privacy Policy"
      >
        <p>
          CTTS respects your privacy. We only collect the information you choose
          to share with us — such as your name and email address when you
          contact us or subscribe to updates.
        </p>
        <p>
          We use this information solely to respond to your enquiries and to send
          you relevant insights. We never sell your data to third parties, and
          you can request its removal at any time.
        </p>
        <p>
          For any privacy request, email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>.
        </p>
      </Modal>

      <Modal
        open={legal === "terms"}
        onClose={() => setLegal(null)}
        eyebrow="Legal"
        title="Terms of Service"
      >
        <p>
          By using the CTTS website and services, you agree to use them lawfully
          and in good faith. All content, branding, and materials on this site
          are the property of CTTS.
        </p>
        <p>
          Our insights and tools are provided for informational purposes and do
          not constitute financial advice. You remain responsible for your own
          trading and investment decisions.
        </p>
        <p>
          Questions about these terms? Reach us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>.
        </p>
      </Modal>
    </footer>
  );
};

export default Footer;
