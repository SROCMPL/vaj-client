"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

function AccordionItem({ question, answer, isOpen, toggleOpen }) {
  return (
    <div className="border-b border-border-divider last:border-0 py-4">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center text-left py-1.5 font-sans font-black text-sm sm:text-base text-foreground hover:text-secondary transition-colors focus:outline-none cursor-pointer"
      >
        <span>{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-text-muted shrink-0 ml-4"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-text-muted text-xs sm:text-sm leading-relaxed pt-1.5 pb-3 text-justify pr-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What services does VAJ Online Services provide?",
      answer: "VAJ Online Services Pvt Ltd provides IT consulting, custom software architectures, and automated cloud deployments. We build responsive Next.js platforms, modular backend API layers, programmatic SEO campaigns, and containerized clusters (AWS/K8s) tailored to maximize uptime.",
    },
    {
      question: "How do custom API & CRM pipelines help my business operations?",
      answer: "Custom API pipelines connect your frontend platform to customer reservation engines, administrative panels, and databases. They streamline business data synchronizations, reduce manual workflow tasks, and secure API handoffs.",
    },
    {
      question: "What is programmatic SEO and why is it important?",
      answer: "Programmatic SEO involves creating high-quality, database-driven landing pages designed to capture specific, long-tail search queries. By automating route configurations and meta tags, we help your business capture organic web search traffic rapidly.",
    },
    {
      question: "How does VAJ guarantee high platform uptime?",
      answer: "We deploy our websites on secure serverless networks (like Vercel and AWS) and pack backend routes with Docker containers and automated load balancers to distribute traffic spikes seamlessly without cold start performance hits.",
    },
    {
      question: "How long does a custom web platform build take?",
      answer: "Project builds vary depending on scope. Standard responsive website designs and basic API integrations are delivered within 3-4 weeks. Complex custom SaaS consoles, headless CRMs, or ML pipelines take between 6-8 weeks.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-24 bg-background scroll-mt-10 border-b border-border-divider transition-colors duration-350">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
            // COMMON FAQ'S
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black leading-tight text-foreground tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-text-muted text-xs sm:text-sm leading-relaxed mt-3 max-w-xl mx-auto">
            Answers to common questions about serverless web builds, cloud deployments, programmatic SEO, and custom API systems.
          </p>
        </div>

        {/* Accordions */}
        <div className="border-t border-border-divider divide-y divide-border-divider">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              toggleOpen={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
