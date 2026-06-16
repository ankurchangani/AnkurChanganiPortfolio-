import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThreeDButton } from "@/components/ThreeDButton";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
];

const Path = (props) => (
  <motion.path
    fill="transparent"
    strokeWidth="3"
    stroke="#20b2a6"
    strokeLinecap="round"
    {...props}
  />
);

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled ? "glass-strong py-2.5 shadow-xl" : "bg-transparent py-5"
      } z-50`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-2xl font-display font-extrabold tracking-tight hover:text-primary transition-colors flex items-center gap-1 text-white"
        >
          AC<span className="text-[#20b2a6]">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1 border border-border/40">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="px-5 py-2 text-sm font-medium text-muted-foreground hover:text-white rounded-full hover:bg-surface/50 transition-all duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="#contact">
            <ThreeDButton variant="primary" size="sm">
              Contact Me
            </ThreeDButton>
          </a>
        </div>

        {/* Mobile Menu Button (Tactile Hamburger) */}
        <button
          className="md:hidden z-50 p-2.5 text-[#20b2a6] relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#1f2830] border border-[#242b32] active:scale-95 transition-all shadow-md cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <svg width="18" height="18" viewBox="0 0 23 23">
            <Path
              variants={{
                closed: { d: "M 2 2.5 L 20 2.5" },
                open: { d: "M 3 16.5 L 17 2.5" },
              }}
              animate={isMobileMenuOpen ? "open" : "closed"}
              transition={{ duration: 0.3 }}
            />
            <Path
              d="M 2 9.423 L 20 9.423"
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 },
              }}
              animate={isMobileMenuOpen ? "open" : "closed"}
              transition={{ duration: 0.2 }}
            />
            <Path
              variants={{
                closed: { d: "M 2 16.346 L 20 16.346" },
                open: { d: "M 3 2.5 L 17 16.346" },
              }}
              animate={isMobileMenuOpen ? "open" : "closed"}
              transition={{ duration: 0.3 }}
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Container */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass-strong border-b border-border/40 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.08, ease: "easeOut" }}
                  href={link.href}
                  key={index}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-semibold text-muted-foreground hover:text-white py-2.5 border-b border-border/20 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ delay: navLinks.length * 0.08, ease: "easeOut" }}
                className="pt-2"
              >
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <ThreeDButton variant="primary" className="w-full">
                    Contact Me
                  </ThreeDButton>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
