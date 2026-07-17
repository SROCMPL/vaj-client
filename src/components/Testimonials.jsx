"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials = [
    {
      name: "Amit Patel",
      role: "CTO, Voltaic Inc",
      text: "The web portal developed by VAJ Online Services transformed our solar operations. Their ability to handle serverless database clusters and visual analytics consoles cut our latency in half. We had zero downtime during migration.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
    },
    {
      name: "Sanjay Mehta",
      role: "Co-Founder, Vertex Labs",
      text: "We needed a custom ML pipeline integrated with a responsive web dashboard. The VAJ engineering team delivered an optimized Next.js codebase that scales seamlessly. Highly communicative team.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    },
    {
      name: "Deepa Nair",
      role: "VP of Product, Optima SaaS",
      text: "Exceptional technical expertise. They constructed our custom headless CRM and connected it to multiple live geolocational API endpoints without any friction. The edge performance is outstanding.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    },
    {
      name: "Karan Johar",
      role: "Product Director, AetherFi",
      text: "Their cloud deployment strategies and automated indexing configurations drove massive organic search traffic to our decentralized ledger platform. They act as a real engineering partner.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    },
  ];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 md:py-24 bg-background overflow-hidden border-b border-border-divider transition-colors duration-350">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-12 text-center mx-auto">
          <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
            // CLIENT SPOTLIGHTS
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black leading-tight text-foreground tracking-tight">
            Trusted by <span className="text-primary">Engineering Pioneers</span>
          </h2>
        </div>

        {/* Spotlight Testimonial Card */}
        <div className="relative rounded-2xl bg-card-bg border border-card-border p-8 md:p-12 shadow-lg min-h-[300px] flex flex-col justify-between overflow-hidden group">
          <Quote className="w-16 h-16 text-secondary/5 absolute -top-2 -left-2 rotate-180" />
          <Quote className="w-16 h-16 text-secondary/5 absolute -bottom-2 -right-2" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 flex-1 flex flex-col justify-between relative z-10"
            >
              <div>
                {/* Rating stars */}
                <div className="flex text-amber-500 mb-6 justify-center lg:justify-start">
                  {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-foreground text-sm sm:text-base md:text-lg leading-relaxed italic text-center lg:text-justify font-medium">
                  "{testimonials[activeIdx].text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-border-divider">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden relative border border-logo-border shadow-sm">
                    <Image
                      src={testimonials[activeIdx].avatar}
                      alt={`${testimonials[activeIdx].name} avatar`}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-sans font-black text-xs sm:text-sm text-foreground leading-none">
                      {testimonials[activeIdx].name}
                    </h4>
                    <p className="text-[10px] font-semibold text-text-muted mt-1 leading-none">
                      {testimonials[activeIdx].role}
                    </p>
                  </div>
                </div>

                {/* Manual Navigation Controls */}
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="w-8 h-8 rounded-lg border border-card-border bg-logo-bg hover:border-secondary/20 hover:text-secondary flex items-center justify-center text-text-muted transition-all cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-8 h-8 rounded-lg border border-card-border bg-logo-bg hover:border-secondary/20 hover:text-secondary flex items-center justify-center text-text-muted transition-all cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Index Dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === i ? "w-6 bg-secondary" : "w-1.5 bg-zinc-800 hover:bg-zinc-700"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
