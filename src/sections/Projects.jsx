import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    index: "01",
    name: "DentWise",
    subtitle: "AI-Powered Dental Clinic Management System",
    category: "Healthcare Technology",
    technologies: [
      "Next.js 16",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "Supabase",
      "Gemini AI",
    ],
    description: [
      "Developed a responsive dental clinic management platform with modules for patients, appointments, billing, prescriptions and clinic administration.",
      "Implemented authentication and role-based access control.",
      "Designed interactive dashboards for managing patient information and clinic operations.",
      "Integrated database operations with Supabase and Prisma ORM, and developed APIs.",
      "Integrated Gemini AI chat assistance for clinic-related queries and deployed the application on Vercel.",
    ],
    liveDemo: "https://dental-clinic-erp-six.vercel.app/",
  },
  {
    index: "02",
    name: "Finovexa",
    subtitle: "Personal Finance Management Platform",
    category: "Finance Technology",
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Supabase",
      "Prisma ORM",
    ],
    description: [
      "Developed responsive financial management interfaces using Next.js with server-side rendering (SSR).",
      "Integrated Supabase authentication and database.",
      "Used Prisma ORM for structured, type-safe database queries and a maintainable architecture.",
    ],
    liveDemo: "https://finance-web-sigma.vercel.app/",
  },
  {
    index: "03",
    name: "K72",
    subtitle: "Interactive Animated Website",
    category: "Creative Web Development",
    technologies: [
      "React.js",
      "JavaScript",
      "Vite",
      "GSAP",
      "Tailwind CSS",
    ],
    description: [
      "Built a responsive website with smooth scroll-driven animations using React.js and GSAP.",
      "Created custom animation sequences, scroll-triggered effects and fluid visual transitions.",
    ],
    liveDemo: "https://website-k72.netlify.app/",
  },
];

export const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-projects='header']",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-project-card]",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-projects='grid']",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 bg-cream/60 dark:bg-card/40 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="space-y-4 max-w-2xl">
            <span data-projects="header" className="editorial-kicker">
              Selected Projects
            </span>
            <h2
              data-projects="header"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-foreground"
            >
              Three builds across{" "}
              <span className="font-serif italic font-normal text-accent">
                healthcare, finance &amp; motion.
              </span>
            </h2>
          </div>

          <p
            data-projects="header"
            className="text-sm text-muted-foreground max-w-sm leading-relaxed"
          >
            Production web applications showcasing responsive UI architecture,
            authentication, database integration, and GSAP choreography.
          </p>
        </div>

        {/* Clean Typographic Editorial Project Grid (No Screenshots) */}
        <div
          data-projects="grid"
          className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-border"
        >
          {projects.map((project) => (
            <article
              key={project.name}
              data-project-card
              className="relative p-8 md:p-9 bg-background border-r border-b border-border hover:bg-card transition-colors duration-250 flex flex-col justify-between gap-8 group"
            >
              {/* Subtle top terracotta accent bar on hover */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
              />

              <div className="space-y-6">
                {/* Index & Category */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-border">
                  <div className="space-y-1">
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-accent block">
                      {project.category}
                    </span>
                    <span className="text-xs font-display tracking-[0.14em] text-muted-foreground block">
                      Project {project.index} / 03
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-3xl font-bold leading-none text-border group-hover:text-accent/70 transition-colors"
                  >
                    {project.index}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 font-serif italic text-base text-muted-foreground">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description Bullet Points */}
                <ul className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
                  {project.description.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <span
                        className="w-1.5 h-1.5 bg-accent mt-2 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Technologies & Live Demo Action */}
              <div className="space-y-6 pt-6 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="editorial-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn-primary w-full"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
