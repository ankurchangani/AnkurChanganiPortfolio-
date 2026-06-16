import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ThreeDButton } from "@/components/ThreeDButton";
import { ThreeDCard } from "@/components/ThreeDCard";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Download,
} from "lucide-react";

const skills = [
  "Html",
  "Css",
  "Bootstrap",
  "Tailwind Css",
  "Javascript (ES6+)",
  "React js",
  "Next js",
];

export const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate badge, headings, text, buttons, social icons sequentially
      gsap.fromTo(
        ".hero-fade-up",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      // Scale up the profile card slightly
      gsap.fromTo(
        ".hero-profile-card",
        { opacity: 0, scale: 0.9, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.3,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0f1418] pt-28 pb-16"
    >
      {/* Background Cover Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1418]/50 via-[#0f1418]/90 to-[#0f1418]" />
      </div>

      {/* Floating Animated Green Dots (Particle effect) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-50"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                12 + Math.random() * 15
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Text Details */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="hero-fade-up">
              <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full glass border border-border/40 text-sm text-[#20b2a6]">
                <span className="w-2 h-2 bg-[#20b2a6] rounded-full animate-pulse" />
                Front End Developer
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="hero-fade-up text-5xl sm:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
                Ankur Changani
              </h1>
              <p className="hero-fade-up text-lg text-muted-foreground max-w-xl font-sans leading-relaxed">
                Hi, I'm Ankur Changani, a dedicated Front-End Developer with
                expertise in modern front-end technologies and web development.
                I specialize in creating responsive and user-friendly web
                interfaces. I bring a detail-oriented mindset and strong
                problem-solving abilities, eager to contribute to dynamic projects.
              </p>
            </div>

            {/* Tactical 3D Action Buttons */}
            <div className="hero-fade-up flex flex-wrap gap-5 pt-2">
              <a href="#contact">
                <ThreeDButton variant="primary" size="lg">
                  Contact Me <ArrowRight className="w-5 h-5 ml-1" />
                </ThreeDButton>
              </a>

              <a
                href="https://drive.google.com/drive/folders/1PBDGA0lgc-r1K-icuj9V9YCzjrwMcO-U?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ThreeDButton variant="secondary" size="lg">
                  <Download className="w-5 h-5 mr-1 text-[#20b2a6]" />
                  Download CV
                </ThreeDButton>
              </a>
            </div>

            {/* Social Connect Options */}
            <div className="hero-fade-up flex items-center gap-4 pt-1">
              {[
                { icon: Github, href: "https://github.com/ankurchangani", label: "GitHub" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/ankur-changani-3aaa38388/",
                  label: "LinkedIn",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 rounded-full bg-[#1f2830] border border-[#242b32] text-muted-foreground hover:text-white hover:border-[#20b2a6] hover:shadow-[0_0_15px_rgba(32,178,166,0.3)] transition-all duration-300 active:scale-90"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - 3D Perspective Card (Profile Picture) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="hero-profile-card w-full max-w-sm">
              <ThreeDCard tiltMax={10} className="rounded-3xl shadow-2xl">
                <div className="relative glass p-2 rounded-3xl border border-[#20b2a6]/20 bg-[#141a1f]/80 [transform-style:preserve-3d]">
                  
                  {/* Outer glow layer floating slightly in front */}
                  <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none translate-z-10" />

                  <img
                    src="/profile-photo.jpg"
                    alt="Ankur Changani"
                    className="w-full aspect-[4/5] object-cover rounded-2xl"
                  />

                  {/* 3D Floating Status Badge */}
                  <div className="absolute -bottom-4 -right-4 glass border border-[#20b2a6]/40 rounded-2xl px-5 py-3.5 shadow-xl [transform:translateZ(40px)] animate-float">
                    <div className="flex items-center gap-2.5">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-semibold text-white tracking-wide font-display">
                        Available for Work
                      </span>
                    </div>
                  </div>

                </div>
              </ThreeDCard>
            </div>
          </div>

        </div>

        {/* Dynamic Skills Infinite Marquee */}
        <div className="mt-24 pt-8 border-t border-border/20">
          <p className="text-xs uppercase tracking-widest text-[#20b2a6] mb-8 text-center font-display font-semibold">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden w-full">
            {/* Fade Gradients for edge masking */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0f1418] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0f1418] to-transparent z-10 pointer-events-none" />
            
            <div className="flex animate-marquee whitespace-nowrap">
              {[...skills, ...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-10">
                  <span className="text-xl sm:text-2xl font-display font-bold text-muted-foreground/30 hover:text-[#20b2a6] cursor-default transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#about"
          className="flex flex-col items-center gap-1.5 text-muted-foreground hover:text-[#20b2a6] transition-colors group"
        >
          <span className="text-[10px] font-display font-semibold uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce text-[#20b2a6]" />
        </a>
      </div>
    </section>
  );
};
