"use client";

import { motion } from "framer-motion";
import { ArrowRight, Activity, Cpu, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function Portfolio() {
  const projects = [
    {
      title: "Voltaic Portal",
      category: "Serverless Cloud Dashboard",
      description: "Engineered a high-performance console dashboard connecting Voltaic solar operations to live analytics checkpoints. We developed modular GraphQL handlers to bundle real-time usage parameters and reduce telemetry cold start latency.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
      stats: "1.4s Cold Start",
      details: ["GraphQL APIs", "AWS Lambda", "Next.js Console", "Edge Routing"],
      icon: <Cpu className="w-4 h-4 text-secondary" />,
    },
    {
      title: "Vertex AI Engine",
      category: "Custom ML Pipeline",
      description: "Built serverless API endpoints parsing live text prompts and generating automated analytics summaries. We constructed microservices inside isolated Docker container systems to optimize model inference queues.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
      stats: "4.5x Latency Drop",
      details: ["Docker Engine", "FastAPI Python", "Cluster Pods", "Redis Queue"],
      icon: <Activity className="w-4 h-4 text-secondary" />,
    },
    {
      title: "Optima SaaS",
      category: "Headless CRM Portal",
      description: "Integrated a custom client database layout and automated lead reservation synchronization pipeline. We designed a web socket server configuration to secure real-time customer data updates across all active nodes.",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
      stats: "32k Live Leads",
      details: ["WebSockets", "Node.js Server", "PostgreSQL", "Tailwind CSS"],
      icon: <ShieldCheck className="w-4 h-4 text-secondary" />,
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
    <section id="work" className="py-20 md:py-24 bg-background scroll-mt-10 border-b border-border-divider transition-colors duration-350">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
            // RECENT VENTURES
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black leading-tight text-foreground tracking-tight">
            Case Studies in <br />
            Next-Gen <span className="text-primary">Software Engineering</span>
          </h2>
          <p className="text-text-muted text-xs sm:text-sm leading-relaxed mt-3">
            Explore how we design and deploy scalable cloud infrastructures and high-speed web platforms for leading brands.
          </p>
        </div>

        {/* Alternating Case Study Blocks */}
        <div className="space-y-16 md:space-y-24">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, type: "spring", stiffness: 70 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Image Column (Alternating Order) */}
              <div className={`lg:col-span-6 relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-card-border bg-logo-bg shadow-lg group ${
                idx % 2 === 1 ? "lg:order-last" : ""
              }`}>
                <Image
                  src={project.image}
                  alt={`${project.title} case preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-102 transition-transform duration-500"
                />
                
                {/* Floating Stats Indicator */}
                <div className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-sm border border-card-border px-3.5 py-1.5 rounded-lg text-[10px] font-black text-secondary shadow-md">
                  {project.stats}
                </div>
              </div>

              {/* Text Info Column */}
              <div className="lg:col-span-6 flex flex-col justify-between h-full py-2">
                <div>
                  {/* Category Tag */}
                  <span className="text-[9px] font-black text-secondary uppercase tracking-widest block mb-2">
                    // {project.category}
                  </span>
                  
                  <h3 className="font-sans font-black text-xl md:text-2xl text-foreground mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs text-text-muted leading-relaxed text-justify mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Sub-elements & Action */}
                <div className="space-y-6">
                  {/* Module tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.details.map((detail, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-card-bg border border-card-border font-mono text-[9px] text-zinc-300"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>

                  <div className="h-[1px] bg-border-divider w-full" />

                  {/* Primary Link CTA */}
                  <button
                    onClick={handleCTA}
                    className="group flex items-center gap-2 font-black text-[10px] text-foreground hover:text-secondary uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    <span>Request Similar Integration</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
