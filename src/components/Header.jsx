"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Theme initialization
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsLight(true);
      document.documentElement.classList.add("light");
    } else {
      setIsLight(false);
      document.documentElement.classList.remove("light");
    }

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isLight) {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
      setIsLight(false);
    } else {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
      setIsLight(true);
    }
  };

  const navLinks = [
    { name: "Focus Areas", href: "#focus-areas" },
    { name: "Services", href: "#services" },
    { name: "Ventures", href: "#work" },
    { name: "FAQ", href: "#faq" },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      setIsOpen(false);
      const yOffset = -70;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
          scrolled
            ? "bg-header-bg backdrop-blur-md border-b border-card-border py-3 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group z-50">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <img
                src={isLight ? "/logo.jpeg" : "/dark_logo.png"}
                alt="VAJ Online Services Logo"
                className="object-contain w-full h-full"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-[12px] font-bold text-text-muted hover:text-foreground transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Let's Talk CTA, Theme Toggle, & Menu Trigger */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-card-border bg-card-bg text-foreground hover:border-secondary/20 transition-all duration-300 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isLight ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="hidden md:flex items-center gap-1.5 bg-foreground text-background px-4 py-2 rounded-full font-bold text-[10px] tracking-wider hover:bg-secondary hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
            >
              GET IN TOUCH
              <ArrowRight className="w-3 h-3" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center border border-card-border bg-card-bg hover:bg-white/10 active:scale-95 transition-all text-foreground"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[280px] bg-background border-l border-card-border p-6 pt-20 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, idx) => (
                  <motion.a
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-lg font-black text-foreground hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex flex-col gap-3"
              >
                <div className="h-[1px] bg-border-divider w-full my-3"></div>
                <p className="text-[9px] text-text-muted font-bold tracking-wider uppercase">
                  Let's make something exceptional
                </p>
                <a
                  href="mailto:contact@vajonlineservices.com"
                  className="text-xs font-bold text-foreground hover:text-secondary transition-colors"
                >
                  contact@vajonlineservices.com
                </a>

                {/* Mobile Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className="w-full py-2.5 rounded-xl border border-card-border bg-card-bg flex items-center justify-center gap-2 text-xs font-bold text-foreground cursor-pointer"
                >
                  {isLight ? (
                    <>
                      <Moon className="w-4 h-4" /> Dark Mode
                    </>
                  ) : (
                    <>
                      <Sun className="w-4 h-4 text-amber-400" /> Light Mode
                    </>
                  )}
                </button>

                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "#contact")}
                  className="w-full py-3 bg-primary text-white rounded-xl font-bold text-xs text-center hover:bg-primary-dark transition-colors shadow-md shadow-primary/20 flex items-center justify-center gap-1.5"
                >
                  Start Project Build
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
