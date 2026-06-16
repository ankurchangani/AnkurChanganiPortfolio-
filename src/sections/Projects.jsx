import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { ThreeDButton } from "@/components/ThreeDButton";
import { ThreeDCard } from "@/components/ThreeDCard";

const projects = [
  {
    title: "Admin panel",
    description:
      "An ECommerce admin panel with jQuery and css Bootstrap, featuring user management, sales reporting, and interactive data analytics.",
    tags: ["Html", "Css", "Jquery"],
    link: "https://dashboard-panel-admin.netlify.app/",
    github: "https://github.com/ankurchangani/Adminpanel",
  },
  {
    title: "Music School",
    description:
      "Responsive Music School website using Next.js and Tailwind CSS. Features dynamic schedule routes and customized visual grids.",
    tags: ["Next.js", "Tailwind Css"],
    link: "https://music-school-web-ten.vercel.app/",
    github: "https://github.com/ankurchangani/Music-School-web",
  },
  {
    title: "Ai Finance Platform",
    description:
      "Finance tracker and planning website using Next.js, Supabase, Gemini AI, Prisma, and customized Tailwind styling.",
    tags: ["Next.js", "Supabase", "Gemini AI", "Prisma", "Shadcn ui"],
    link: "https://finance-web-sigma.vercel.app/",
    github: "https://github.com/ankurchangani/Finance-web.git",
  },
  {
    title: "Movie Management Admin Panel",
    description:
      "Admin control panel dashboard to upload, modify, and monitor movies using React, state managers, and Firebase backend database.",
    tags: ["React", "Firebase"],
    link: "https://cleancoreadmin.netlify.app/",
    github: "https://github.com/ankurchangani/Movie_Management_ReactJs",
  },
  {
    title: "Movie Management User Panel",
    description:
      "Public user panel website to browse movies with custom filters, user authentication, and real-time subscription details.",
    tags: ["React", "Firebase"],
    link: "https://cinemoviefix.netlify.app/",
    github: "https://github.com/ankurchangani/Movie_Management_ReactJs",
  },
  {
    title: "Blog App",
    description:
      "Fullstack Recipe and Blog App built with React, Redux Toolkit, Cloudinary image upload hosting, and Firebase realtime features.",
    tags: ["React", "Firebase", "Tailwind Css", "Redux", "Cloudinary"],
    link: "https://blog-app-reactjs-jwcq.vercel.app/",
    github: "https://github.com/ankurchangani/blog-app-reactjs",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-28 relative bg-[#0f1418] overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#f5a623]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-20">
          <span className="text-[#20b2a6] font-display text-sm font-bold tracking-wider uppercase">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-display font-extrabold mt-4 mb-6 text-white">
            Projects that
            <span className="font-serif italic font-normal text-muted-foreground">
              {" "}make an impact.
            </span>
          </h2>

          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A selection of my recent work, from complex web dashboards to
            interactive tools that solve real-world problems.
          </p>
        </div>

        {/* Typographic Projects Grid (No Images) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="h-full">
              <ThreeDCard tiltMax={10}>
                <div className="relative h-full rounded-2xl bg-[#141a1f]/90 border border-border/80 hover:border-[#20b2a6]/40 p-6 flex flex-col justify-between transition-all duration-300 [transform-style:preserve-3d] shadow-xl overflow-hidden group">
                  
                  {/* Decorative Geometric Grid Layer */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
                  
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between border-b border-border/40 pb-4 mb-5 [transform:translateZ(20px)]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/80" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                      <span className="w-2 h-2 rounded-full bg-[#20b2a6]/80 animate-pulse" />
                    </div>
                    <span className="text-[10px] font-display font-bold text-[#20b2a6]/60 uppercase tracking-widest">
                      // PRJ_0{idx + 1}
                    </span>
                  </div>

                  {/* Project Info */}
                  <div className="space-y-4 [transform:translateZ(30px)] flex-grow">
                    <h3 className="text-xl font-display font-extrabold text-white group-hover:text-[#20b2a6] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-2 pb-4">
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="px-3 py-1 rounded-lg bg-[#1f2830] border border-border/50 text-xs font-semibold text-muted-foreground hover:border-[#20b2a6]/50 hover:text-white transition-all duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links as dual physical 3D Buttons */}
                  <div className="flex items-center gap-4.5 pt-4 border-t border-border/30 [transform:translateZ(45px)]">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <ThreeDButton variant="primary" size="sm" className="w-full">
                        Live Link
                        <ArrowUpRight className="w-4 h-4" />
                      </ThreeDButton>
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <ThreeDButton variant="secondary" size="sm" className="w-full">
                        GitHub
                        <Github className="w-4 h-4 text-[#20b2a6]" />
                      </ThreeDButton>
                    </a>
                  </div>

                </div>
              </ThreeDCard>
            </div>
          ))}
        </div>

        {/* More Projects Button */}
        <div className="text-center mt-20">
          <a
            href="https://github.com/ankurchangani"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <ThreeDButton variant="highlight" size="lg">
              More Projects on GitHub
              <ArrowUpRight className="w-5 h-5 ml-1" />
            </ThreeDButton>
          </a>
        </div>

      </div>
    </section>
  );
};