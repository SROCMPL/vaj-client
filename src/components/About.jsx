"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

function StatCounter({ value, suffix = "", duration = 1.2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) {
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-sans font-black text-3xl sm:text-4xl text-foreground">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section id="focus-areas" className="py-20 md:py-24 bg-background overflow-hidden scroll-mt-10 border-b border-border-divider transition-colors duration-350">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
              // DESIGN PHILOSOPHY
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black leading-tight text-foreground tracking-tight">
              Why High-Growth Teams Deploy with <br className="hidden sm:inline" />
              <span className="text-gradient-purple">VAJ Online Services</span>
            </h2>
            <p className="text-text-muted text-xs sm:text-sm leading-relaxed mt-5 text-justify">
              VAJ Online Services is a premier developer-centric website builder and cloud architect. We construct high-converting digital architectures utilizing serverless Next.js frameworks, responsive API clusters, and headless CMS platforms designed to scale traffic.
            </p>
            <p className="text-text-muted text-xs sm:text-sm leading-relaxed mt-3.5 text-justify">
              Our engineering team integrates automated cloud deployment pipelines, programmatic SEO databases, and cohesive UX wireframes that align your business workflows with client demand to secure high-performance execution.
            </p>
          </motion.div>

          {/* Right Stats Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6"
          >
            <motion.div 
              variants={cardVariants}
              className="p-5 rounded-2xl bg-card-bg border border-card-border flex flex-col justify-between hover:border-secondary/20 transition-all duration-300 shadow-sm"
            >
              <h3 className="mb-1">
                <StatCounter value="80" suffix="+" />
              </h3>
              <p className="text-[9px] font-black text-text-muted uppercase tracking-widest leading-none">
                Deploy API Pipelines
              </p>
            </motion.div>

            <motion.div 
              variants={cardVariants}
              className="p-5 rounded-2xl bg-card-bg border border-card-border flex flex-col justify-between hover:border-secondary/20 transition-all duration-300 shadow-sm"
            >
              <h3 className="mb-1">
                <StatCounter value="150" suffix="+" />
              </h3>
              <p className="text-[9px] font-black text-text-muted uppercase tracking-widest leading-none">
                Completed Deliveries
              </p>
            </motion.div>

            <motion.div 
              variants={cardVariants}
              className="col-span-2 p-5 rounded-2xl bg-foreground text-background border border-card-border flex flex-col items-center justify-center text-center shadow-lg hover:opacity-90 transition-all duration-300"
            >
              <h3 className="mb-1">
                <span className="font-sans font-black text-3xl sm:text-4xl text-primary-light">
                  99.99%
                </span>
              </h3>
              <p className="text-[9px] font-black text-background/80 uppercase tracking-widest leading-none">
                Simulated Operational Uptime
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
