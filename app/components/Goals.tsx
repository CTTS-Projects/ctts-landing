"use client"

import React from "react";
import { motion } from "framer-motion";
import { Rocket, BarChart2, Users2, Calendar } from "lucide-react";

const goals = [
  {
    title: "Market Ready",
    description: "Launch operations within 6 months.",
    icon: <Rocket size={28} className="text-blue-400" />,
    label: "Phase 1"
  },
  {
    title: "Revenue Milestone",
    description: "Achieve 1 Billion in revenue by 2nd year.",
    icon: <BarChart2 size={28} className="text-indigo-400" />,
    label: "Growth"
  },
  {
    title: "Client Network",
    description: "Secure 2500 SME clients and 20,000 retail users by Year 1.",
    icon: <Users2 size={28} className="text-cyan-400" />,
    label: "Reach"
  }
];

const Goals = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider"
            >
              <Calendar size={14} /> Roadmap 2026
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-white leading-tight"
            >
              Our Strategic <span className="text-primary">Goals</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-500 max-w-md text-sm leading-relaxed"
          >
            We are committed to delivering measurable impact and sustainable growth
            as we scale our digital infrastructure across the continent.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass p-8 rounded-[32px] border-white/5 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {goal.icon}
              </div>

              <div className="space-y-6 relative z-10">
                <div className="text-primary font-bold text-xs uppercase tracking-widest">{goal.label}</div>
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-inner group-hover:border-primary/50 transition-colors duration-500">
                  {goal.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">{goal.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">
                    {goal.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Goals;
