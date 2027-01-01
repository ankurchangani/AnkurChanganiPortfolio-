import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, Download, Github, Linkedin } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/drive/folders/1PBDGA0lgc-r1K-icuj9V9YCzjrwMcO-U";

const specializations = [
  "React.js",
  "Next.js",
  "TypeScript",
  "AI Automation",
  "Voice Agents",
];

export const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero='meta']",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.25 }
      )
        .fromTo(
          "[data-hero='title-line']",
          { y: 42, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          "-=0.35"
        )
        .fromTo(
          "[data-hero='role']",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero='intro']",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          "[data-hero='actions']",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.35"
        )
        .fromTo(
          "[data-hero='socials']",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.06 },
          "-=0.3"
        )
        .fromTo(
          "[data-hero='portrait']",
          { opacity: 0, scale: 1.04, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: "power2.out" },
          0.3
        )
        .fromTo(
          "[data-hero='frame-rule']",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-center bg-site-surface border-b border-border overflow-x-clip"
    >
      <div className="max-w-7xl w-full mx-auto px-6 md:px-10">
        {/* Asymmetric Editorial Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column — Editorial Typography */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
            {/* Subtle Availability Indicator */}
            <div
              data-hero="meta"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <span className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-muted-foreground">
                <span
                  className="w-2 h-2 bg-accent inline-block flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Open to opportunities &amp; collaborations</span>
              </span>
            </div>

            {/* Name & Title */}
            <div className="space-y-4">
              <h1
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                className="font-medium tracking-[-0.02em] text-foreground leading-[1.02] text-6xl sm:text-7xl md:text-8xl xl:text-[6.25rem]"
              >
                <span className="block overflow-hidden pb-1">
                  <span data-hero="title-line" className="block will-change-transform">
                    Ankur
                  </span>
                </span>
                <span className="block overflow-hidden pb-3 -mb-3">
                  <span
                    data-hero="title-line"
                    className="block will-change-transform"
                  >
                    Changani<span className="text-accent">.</span>
                  </span>
                </span>
              </h1>

              <p
                data-hero="role"
                className="flex items-center gap-4 pt-1 text-2xl sm:text-3xl font-display italic text-accent"
              >
                <span
                  className="inline-block w-10 h-[1px] bg-accent flex-shrink-0"
                  aria-hidden="true"
                />
                Front-End Developer
              </p>
            </div>

            {/* Introduction */}
            <p
              data-hero="intro"
              className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              I build responsive web applications and modern digital experiences
              using React.js, Next.js and TypeScript. I also explore AI
              automation and voice agent solutions to solve real business
              problems.
            </p>

            {/* Primary Actions */}
            <div
              data-hero="actions"
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a href="#projects" className="editorial-btn-primary">
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={2} />
              </a>
              <a href="#contact" className="editorial-btn-secondary">
                Contact Me
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn-secondary"
              >
                <Download className="w-4 h-4 text-accent" strokeWidth={1.75} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links & Focus Strip */}
            <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <a
                  data-hero="socials"
                  href="https://www.linkedin.com/in/ankur-changani-3aaa38388/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ankur Changani on LinkedIn"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-border text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground hover:text-accent hover:border-accent transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>LinkedIn</span>
                </a>
                <a
                  data-hero="socials"
                  href="https://github.com/ankurchangani"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ankur Changani on GitHub"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-border text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground hover:text-accent hover:border-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>GitHub</span>
                </a>
              </div>

              <p
                data-hero="socials"
                className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted-foreground flex flex-wrap gap-x-2 gap-y-1 sm:justify-end"
              >
                {specializations.map((spec, idx) => (
                  <span key={spec} className="whitespace-nowrap">
                    {spec}
                    {idx < specializations.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Right Column — Editorial Portrait Frame */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] lg:max-w-[420px]">
              {/* Architectural offset hairline frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-3 left-3 -right-3 -bottom-3 border border-accent/45 pointer-events-none"
              />

              <div
                data-hero="portrait"
                className="relative bg-card border border-border p-2.5 overflow-hidden will-change-transform"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-border/70 bg-white">
                  <img
                    src="/profile.png"
                    alt="Portrait of Ankur Changani, Front-End Developer"
                    width="420"
                    height="525"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>

                {/* Minimal Editorial Caption Bar */}
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Surat, India</span>
                  <span className="text-accent">Portfolio</span>
                </div>

                <div
                  data-hero="frame-rule"
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-accent origin-left"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
