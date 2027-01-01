import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Database, Sparkles, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    index: "01",
    title: "Frontend",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "GSAP",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
      "Responsive Web Design",
      "UI/UX Implementation",
    ],
  },
  {
    index: "02",
    title: "Backend & Database",
    icon: Database,
    skills: [
      "Firebase Authentication",
      "Supabase",
      "Prisma ORM",
      "RESTful APIs",
    ],
  },
  {
    index: "03",
    title: "AI Automation Tools",
    icon: Sparkles,
    skills: [
      "n8n Workflow Automation",
      "AI Automation",
      "Claude Code",
      "Gemini AI",
    ],
  },
  {
    index: "04",
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Vercel", "Netlify", "Postman"],
  },
];

export const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skills='header']",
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
        "[data-skills='group']",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-skills='grid']",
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
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="space-y-4 max-w-2xl">
            <span data-skills="header" className="editorial-kicker">
              Technical Skills
            </span>
            <h2
              data-skills="header"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-foreground"
            >
              Core technologies{" "}
              <span className="font-serif italic font-normal text-accent">
                &amp; workflow tools.
              </span>
            </h2>
          </div>

          <p
            data-skills="header"
            className="text-sm text-muted-foreground max-w-sm leading-relaxed"
          >
            Focused stack across modern frontend engineering, database
            integration, AI workflow automation, and cloud deployment.
          </p>
        </div>

        {/* Categorized Hairline Grid */}
        <div
          data-skills="grid"
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border"
        >
          {skillCategories.map((category) => (
            <div
              key={category.index}
              data-skills="group"
              className="p-8 md:p-10 bg-background border-r border-b border-border hover:bg-card transition-colors duration-250 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-border">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 border border-border bg-secondary text-accent">
                      <category.icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                      {category.title}
                    </h3>
                  </div>

                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-muted-foreground">
                    {category.index}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="editorial-badge">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
