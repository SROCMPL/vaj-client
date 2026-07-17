"use client";

import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  WhatsappIcon,
} from "@/components/SocialIcons";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer() {
  const [isLight, setIsLight] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Read initial theme
    setIsLight(document.documentElement.classList.contains("light"));

    // Watch for theme class changes on <html> in real-time
    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.classList.contains("light"));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const yOffset = -70;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background text-foreground pt-12 pb-6 border-t border-border-divider overflow-hidden transition-colors duration-350">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Upper Footer Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a href="#" className="flex items-center gap-2 group mb-4 w-fit">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src={isLight ? "/logo.jpeg" : "/dark_logo.png"}
                    alt="VAJ Online Services Logo"
                    className="object-contain w-full h-full"
                  />
                </div>
              </a>
              <p className="text-xs text-text-muted leading-relaxed max-w-sm text-justify">
                VAJ Online Services is a premier IT consulting and software
                development partner. We merge responsive Next.js architectures,
                modular API pipelines, and serverless cluster configurations.
              </p>
            </div>

            <p className="text-[9px] text-zinc-500 font-bold tracking-wider mt-6 hidden lg:block">
              © {currentYear} VAJ ONLINE SERVICES. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Focus Areas", href: "#focus-areas" },
                { name: "Core Services", href: "#services" },
                { name: "Recent Ventures", href: "#work" },
                { name: "Common FAQ", href: "#faq" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-[11px] font-bold text-text-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {[
                {
                  name: "Instagram",
                  icon: <InstagramIcon className="w-3 h-3" />,
                  href: "https://instagram.com",
                },
                {
                  name: "WhatsApp",
                  icon: <WhatsappIcon className="w-3 h-3" />,
                  href: "https://whatsapp.com",
                },
                {
                  name: "LinkedIn",
                  icon: <LinkedinIcon className="w-3 h-3" />,
                  href: "https://linkedin.com",
                },
                {
                  name: "YouTube",
                  icon: <YoutubeIcon className="w-3 h-3" />,
                  href: "https://youtube.com",
                },
              ].map((soc) => (
                <li key={soc.name}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[11px] font-bold text-text-muted hover:text-primary transition-colors duration-200"
                  >
                    {soc.icon}
                    {soc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Address */}
          <div className="lg:col-span-3">
            <h4 className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-4">
              Office Address
            </h4>
            <p className="text-[11px] font-bold text-text-muted leading-relaxed mb-3">
              VAJ Online Services Pvt Ltd <br />
              Phase 1, Hinjawadi IT Park, <br />
              Marunji Road, Pune, <br />
              Maharashtra 411057, IN
            </p>
            <p className="text-[10px] font-bold text-zinc-500 font-sans">
              Tel: +91 99556 68888
            </p>
          </div>
        </div>

        {/* Lower Footer Divider */}
        <div className="border-t border-border-divider pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] text-zinc-500 font-bold tracking-wider lg:hidden">
            © {currentYear} VAJ ONLINE SERVICES. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-4 text-[9px] text-zinc-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>

          {/* Scroll to Top Trigger */}
          <button
            onClick={handleScrollTop}
            className="w-8 h-8 rounded-lg border border-border-divider flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-300 group active:scale-95 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
