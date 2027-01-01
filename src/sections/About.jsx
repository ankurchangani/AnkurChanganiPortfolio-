import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, GraduationCap, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const focusAreas = [
  {
    index: "01",
    title: "Modern Frontend Engineering",
    description:
      "Crafting responsive, accessible interfaces with React.js, Next.js, TypeScript, and Tailwind CSS focused on clarity and performance.",
  },
  {
    index: "02",
    title: "Healthcare & Finance Platforms",
    description:
      "Hands-on project experience building a dental clinic management platform and a personal finance application with authentication, Supabase, and Prisma ORM.",
  },
  {
    index: "03",
    title: "Interactive Web Motion",
    description:
      "Designing scroll-driven sequences and subtle transitions with GSAP while keeping frame rates smooth and respecting reduced motion.",
  },
  {
    index: "04",
    title: "AI Automation & n8n",
    description:
      "Exploring practical AI automation tools, n8n workflows, and voice agent concepts to streamline repetitive business operations.",
  },
];

export const About = () => {
  const [educationOpen, setEducationOpen] = useState(false);
  const sectionRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about='reveal']",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-about='card']",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-about='grid']",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setEducationOpen(false);
    };
    if (educationOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (modalRef.current && !prefersReduced) {
        gsap.fromTo(
          modalRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" }
        );
      }
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [educationOpen]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 bg-cream/60 dark:bg-card/40 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-6">
            <span data-about="reveal" className="editorial-kicker">
              About
            </span>

            <h2
              data-about="reveal"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-foreground"
            >
              Building thoughtful interfaces{" "}
              <span className="font-serif italic font-normal text-accent">
                with modern web tech.
              </span>
            </h2>

            <p
              data-about="reveal"
              className="text-base text-muted-foreground leading-relaxed"
            >
              Front-End Developer working with React.js, Next.js, TypeScript and
              Tailwind CSS to build responsive web applications. Project
              experience includes a dental clinic management platform, a
              personal finance application and a GSAP-animated website, covering
              authentication, database integration with Supabase and Prisma ORM,
              and deployment. Also skilled in AI automation tools, including
              n8n.
            </p>

            <p
              data-about="reveal"
              className="text-sm text-muted-foreground leading-relaxed"
            >
              I care deeply about maintainable component architecture, readable
              typography, and practical user experiences across desktop, tablet,
              and mobile devices.
            </p>

            <div data-about="reveal" className="pt-2">
              <button
                type="button"
                onClick={() => setEducationOpen(true)}
                className="editorial-btn-secondary"
              >
                <GraduationCap className="w-4 h-4 text-accent" strokeWidth={1.75} />
                <span>View Education</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Right Column — Numbered Editorial Focus List */}
          <div
            data-about="grid"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-border"
          >
            {focusAreas.map((item) => (
              <article
                key={item.index}
                data-about="card"
                className="p-7 md:p-8 bg-background border-r border-b border-border hover:bg-card transition-colors duration-250 group"
              >
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-accent">
                  {item.index}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Education Modal */}
      {educationOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="education-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setEducationOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <div
            ref={modalRef}
            className="relative z-10 w-full max-w-lg bg-card border border-border p-8"
          >
            <div className="flex items-start justify-between pb-6 border-b border-border">
              <div>
                <span className="editorial-kicker">Background</span>
                <h3
                  id="education-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-foreground"
                >
                  Education
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setEducationOpen(false)}
                aria-label="Close education modal"
                className="inline-flex items-center justify-center w-9 h-9 border border-border text-muted-foreground hover:text-accent hover:border-accent transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="divide-y divide-border mt-2">
              <div className="py-5">
                <p className="font-display text-base font-bold text-foreground">
                  Diploma in Computer Engineering
                </p>
                <p className="text-sm text-accent mt-1">
                  Swarrnim Startup and Innovations University
                </p>
                <p className="mt-2 inline-block px-2.5 py-1 border border-border bg-secondary text-[11px] font-display uppercase tracking-[0.14em] text-muted-foreground">
                  Recently Completed
                </p>
              </div>

              <div className="py-5">
                <p className="font-display text-base font-bold text-foreground">
                  10th SSC — Passed
                </p>
                <p className="text-sm text-accent mt-1">Ramdev Vidyabhavan</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
