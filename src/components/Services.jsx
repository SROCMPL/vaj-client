"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Target, Database, Cloud, Compass, ArrowRight, Layers, CheckCircle } from "lucide-react";

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);

  const services = [
    {
      icon: <Cpu className="w-5 h-5 text-secondary" />,
      title: "Core Web Architectures",
      tagline: "React-Engineered Portals",
      description:
        "We build fast, responsive, and SEO-friendly platforms using Next.js and Tailwind CSS. We focus on clean code patterns, modular styling systems, and low bundle sizes to optimize user retention.",
      stack: ["Next.js 16", "React 19", "Tailwind v4", "Framer Motion", "Turbopack"],
      metrics: { label: "Average Page Load", value: "0.8 seconds" },
    },
    {
      icon: <Target className="w-5 h-5 text-secondary" />,
      title: "Programmatic SEO Engines",
      tagline: "Database-Driven Search Layouts",
      description:
        "We design dynamic routes that compile thousands of landing pages based on search trends. Our systems utilize custom schemas and automated index trackers to capture high-intent organic traffic.",
      stack: ["JSON Schemas", "Next.js Dynamic API", "Google Search API", "Vercel ISR", "XML Sitemaps"],
      metrics: { label: "Indexed Crawl Rate", value: "30k queries/hr" },
    },
    {
      icon: <Database className="w-5 h-5 text-secondary" />,
      title: "Custom API & CRM Pipelines",
      tagline: "Secure Business Data Pools",
      description:
        "We develop custom administration panels and secure microservice integrations. We build custom synchronization APIs that connect calendar reservations, CRM leads, and user analytics.",
      stack: ["PostgreSQL", "Node.js API", "Redis Clusters", "REST / GraphQL", "JWT Auth"],
      metrics: { label: "API Sync Latency", value: "14 milliseconds" },
    },
    {
      icon: <Cloud className="w-5 h-5 text-secondary" />,
      title: "Cloud Systems & Scaling",
      tagline: "Serverless Container Clusters",
      description:
        "We configure containerized clusters (AWS EKS, Google Cloud Run) and serverless pipelines. We implement autoscaling modules, Docker images, and cluster monitoring tools to secure high uptime.",
      stack: ["Docker Engine", "AWS / GCP clusters", "Kubernetes (K8s)", "Serverless Edge", "Prometheus"],
      metrics: { label: "Guaranteed SLA Uptime", value: "99.99%" },
    },
    {
      icon: <Compass className="w-5 h-5 text-secondary" />,
      title: "Brand Systems & Strategy",
      tagline: "Corporate Visual Blueprints",
      description:
        "We construct unified digital guidelines, vector logos, and strategic product plans. We ensure your interface aligns visual design trust with clean customer experience paths.",
      stack: ["Figma Wireframes", "Vector SVG systems", "Brand Manuals", "UX Auditing", "Design Tokens"],
      metrics: { label: "Brand Trust Gain", value: "+2.4x conversion" },
    },
  ];

  const handleCTA = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      const yOffset = -70;
      const y = contactSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 md:py-24 bg-background scroll-mt-10 border-b border-border-divider transition-colors duration-350">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-12">
          <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
            // SERVICE SPECS
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black leading-tight text-foreground tracking-tight">
            Interactive Technical <br />
            Services <span className="text-primary">Dashboard</span>
          </h2>
          <p className="text-text-muted text-xs sm:text-sm leading-relaxed mt-3">
            Select a service tab to review the underlying technologies, custom API structures, and target performance metrics.
          </p>
        </div>

        {/* Dynamic Showcase Panel Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Nav List */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
            {services.map((service, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-300 cursor-pointer group ${
                  activeIdx === idx
                    ? "bg-primary/10 border-primary/30 text-foreground shadow-[0_4px_20px_rgba(124,58,237,0.04)]"
                    : "bg-card-bg/40 border-card-border text-text-muted hover:border-secondary/20 hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                    activeIdx === idx ? "bg-primary/20 border-primary/20 text-primary-light" : "bg-logo-bg border-logo-border text-text-muted group-hover:text-foreground"
                  }`}>
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="font-sans font-black text-xs sm:text-sm leading-none">
                      {service.title}
                    </h3>
                    <p className="text-[9px] text-text-muted mt-1 leading-none font-medium">
                      {service.tagline}
                    </p>
                  </div>
                </div>
                <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  activeIdx === idx ? "text-secondary translate-x-1" : "text-zinc-600 group-hover:translate-x-0.5 group-hover:text-zinc-400"
                }`} />
              </button>
            ))}

            {/* Custom CTA Anchor */}
            <button
              onClick={handleCTA}
              className="mt-2 w-full p-4 rounded-xl border border-dashed border-secondary/30 bg-secondary/5 text-secondary hover:bg-secondary hover:text-black font-black text-xs uppercase tracking-wider text-center transition-all duration-300 cursor-pointer"
            >
              Get Bespoke Consulting Call
            </button>
          </div>

          {/* Right Column: Dynamic Data Showcase Pane */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl bg-card-bg border border-card-border p-6 shadow-md flex flex-col justify-between transition-all duration-350 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-secondary/5 to-transparent rounded-tr-2xl" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Tagline Badge */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-secondary/10 border border-secondary/20 text-[9px] font-black text-secondary uppercase tracking-widest mb-4">
                      <Layers className="w-3.5 h-3.5" />
                      {services[activeIdx].tagline}
                    </div>

                    <h3 className="font-sans font-black text-xl text-foreground mb-3">
                      {services[activeIdx].title}
                    </h3>
                    
                    <p className="text-xs text-text-muted leading-relaxed text-justify">
                      {services[activeIdx].description}
                    </p>
                  </div>

                  {/* Architecture & Tech badges */}
                  <div>
                    <h4 className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-2.5">
                      Architecture Modules & Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {services[activeIdx].stack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded bg-logo-bg border border-logo-border font-mono text-[9px] text-zinc-300 flex items-center gap-1"
                        >
                          <CheckCircle className="w-2.5 h-2.5 text-secondary" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Performance Metric box */}
                  <div className="pt-5 border-t border-border-divider flex justify-between items-center bg-zinc-950/20 -mx-6 -mb-6 p-6 rounded-b-2xl">
                    <div>
                      <span className="text-[9px] font-black text-text-muted uppercase tracking-widest">
                        {services[activeIdx].metrics.label}
                      </span>
                      <p className="font-sans font-black text-lg text-secondary leading-none mt-1">
                        {services[activeIdx].metrics.value}
                      </p>
                    </div>
                    
                    <button
                      onClick={handleCTA}
                      className="group bg-foreground text-background hover:bg-secondary hover:text-black px-4 py-2 rounded-lg font-black text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all duration-300"
                    >
                      Request Integration
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
