"use client";

import { motion } from "framer-motion";
import { Cpu, Target, Award, Rocket, Briefcase, Zap, Globe, Layers } from "lucide-react";

export default function LogoMarquee() {
  const clients = [
    { name: "AetherFi", icon: <Globe className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Krypton.io", icon: <Layers className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Vertex Labs", icon: <Briefcase className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Apex.ai", icon: <Zap className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Voltaic Inc", icon: <Award className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Linear Systems", icon: <Cpu className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Vercel Corp", icon: <Target className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
    { name: "Optima SaaS", icon: <Rocket className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" /> },
  ];

  return (
    <section className="bg-background py-10 border-b border-border-divider transition-colors duration-350">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-[9px] font-black text-text-muted uppercase tracking-[0.2em] mb-8">
          // INTEGRATED WITH MODERN TECH ECOSYSTEMS
        </p>
        
        {/* Static centered grid instead of marquee */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {clients.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              className="flex items-center gap-2.5 border border-card-border rounded-xl px-4 py-3 bg-card-bg hover:border-secondary/20 hover:bg-card-bg/85 transition-all duration-300 group cursor-pointer shadow-sm justify-center"
            >
              <div className="w-7 h-7 rounded-lg bg-logo-bg border border-logo-border flex items-center justify-center group-hover:bg-secondary/5 group-hover:border-secondary/20 transition-all duration-300">
                {client.icon}
              </div>
              <span className="font-sans font-black text-xs tracking-tight text-text-muted group-hover:text-secondary transition-colors duration-300">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
