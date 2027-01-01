import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false
  );
  const [activeSection, setActiveSection] = useState("home");

  const navRef = useRef(null);
  const shortBrandRef = useRef(null);
  const fullBrandRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const isScrolledRef = useRef(isScrolled);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.fromTo(
          navRef.current,
          { y: -24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }
        );
      }
    }, navRef);

    // Initialize brand display state
    if (shortBrandRef.current && fullBrandRef.current) {
      if (window.scrollY > 40) {
        gsap.set(shortBrandRef.current, {
          y: -8,
          opacity: 0,
          pointerEvents: "none",
        });
        gsap.set(fullBrandRef.current, {
          y: 0,
          opacity: 1,
          pointerEvents: "auto",
        });
      } else {
        gsap.set(shortBrandRef.current, {
          y: 0,
          opacity: 1,
          pointerEvents: "auto",
        });
        gsap.set(fullBrandRef.current, {
          y: 8,
          opacity: 0,
          pointerEvents: "none",
        });
      }
    }

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const scrolled = window.scrollY > 40;
        if (scrolled !== isScrolledRef.current) {
          isScrolledRef.current = scrolled;
          setIsScrolled(scrolled);

          const duration = prefersReduced ? 0.01 : 0.3;
          const yOffset = prefersReduced ? 0 : 8;

          if (shortBrandRef.current && fullBrandRef.current) {
            gsap.killTweensOf([shortBrandRef.current, fullBrandRef.current]);
            if (scrolled) {
              gsap.to(shortBrandRef.current, {
                y: -yOffset,
                opacity: 0,
                duration: duration * 0.7,
                ease: "power2.in",
                onComplete: () => {
                  if (shortBrandRef.current) {
                    shortBrandRef.current.style.pointerEvents = "none";
                  }
                },
              });
              gsap.fromTo(
                fullBrandRef.current,
                { y: yOffset, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration,
                  delay: duration * 0.15,
                  ease: "power2.out",
                  onStart: () => {
                    if (fullBrandRef.current) {
                      fullBrandRef.current.style.pointerEvents = "auto";
                    }
                  },
                }
              );
            } else {
              gsap.to(fullBrandRef.current, {
                y: yOffset,
                opacity: 0,
                duration: duration * 0.7,
                ease: "power2.in",
                onComplete: () => {
                  if (fullBrandRef.current) {
                    fullBrandRef.current.style.pointerEvents = "none";
                  }
                },
              });
              gsap.fromTo(
                shortBrandRef.current,
                { y: -yOffset, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration,
                  delay: duration * 0.15,
                  ease: "power2.out",
                  onStart: () => {
                    if (shortBrandRef.current) {
                      shortBrandRef.current.style.pointerEvents = "auto";
                    }
                  },
                }
              );
            }
          }
        }

        // Update active section indicator
        const scrollPos = window.scrollY + 140;
        let current = "home";
        for (const link of navLinks) {
          const id = link.href.slice(1);
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPos) {
            current = id;
          }
        }
        setActiveSection(current);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const shortEl = shortBrandRef.current;
    const fullEl = fullBrandRef.current;
    return () => {
      window.removeEventListener("scroll", handleScroll);
      gsap.killTweensOf([shortEl, fullEl]);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isMobileMenuOpen && mobileDrawerRef.current && !prefersReduced) {
      gsap.fromTo(
        mobileDrawerRef.current.querySelectorAll("a"),
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-border"
          : "bg-background/80 border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between"
      >
        {/* Brand Monogram / Name */}
        <a
          href="#home"
          className="relative flex items-center h-9 font-display font-bold tracking-tight text-foreground hover:text-accent transition-colors select-none"
          aria-label="Ankur Changani Home"
        >
          <span
            ref={shortBrandRef}
            className="text-xl tracking-[0.06em] uppercase whitespace-nowrap"
          >
            AC<span className="text-accent">.</span>
          </span>
          <span
            ref={fullBrandRef}
            className="absolute left-0 text-lg tracking-tight whitespace-nowrap opacity-0 pointer-events-none"
          >
            Ankur Changani<span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative py-2 text-xs font-display font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-accent transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="px-4 py-2.5 border border-foreground bg-foreground text-background hover:bg-accent hover:border-accent hover:text-accent-foreground font-display text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200"
          >
            Contact
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex items-center justify-center w-10 h-10 border border-border bg-transparent text-foreground hover:border-accent hover:text-accent transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.75} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          ref={mobileDrawerRef}
          className="md:hidden border-t border-border bg-background"
        >
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-4 border-b border-border text-sm font-display font-semibold uppercase tracking-[0.16em] text-foreground hover:text-accent transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs text-muted-foreground">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
