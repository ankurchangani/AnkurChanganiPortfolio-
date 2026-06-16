import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThreeDButton } from "@/components/ThreeDButton";
import { ThreeDCard } from "@/components/ThreeDCard";
import { Code2, Lightbulb, Rocket, Users, X } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Strong Fundamentals",
    description:
      "Solid understanding of HTML, CSS, JavaScript, and modern CSS frameworks.",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    description:
      "Quickly adapting to new tools, technologies, and real-world project requirements.",
  },
  {
    icon: Users,
    title: "Team Friendly",
    description:
      "Comfortable working with teams, taking feedback, and improving continuously.",
  },
  {
    icon: Lightbulb,
    title: "Modern Tech",
    description: "Hands-on React.js and Next.js for building modern UIs.",
  },
];

export const About = () => {
  const [open, setOpen] = useState(false);

  return (
    <section id="about" className="py-28 bg-[#0f1418] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#f5a623]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Self Intro */}
          <div className="lg:col-span-6 space-y-8">
            <span className="text-[#20b2a6] font-display text-sm font-bold tracking-wider uppercase">
              About Me
            </span>

            <h2 className="text-4xl md:text-5xl font-display font-extrabold leading-tight text-white">
              Hi, I’m Ankur Changani,
              <span className="font-serif italic font-normal text-muted-foreground block mt-1">
                {" "}
                a Front-End Developer.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground font-sans leading-relaxed">
              <p>
                I am a passionate Front-End Developer skilled in modern front-end
                technologies and web development. I focus on creating
                responsive, user-friendly, and visually appealing interfaces.
              </p>
              <p>
                I enjoy working on dynamic projects and experimenting with new
                technologies. I work with HTML, CSS, CSS frameworks,
                JavaScript, React.js, and Next.js while continuously improving
                my skills.
              </p>
            </div>

            <div className="pt-2">
              <ThreeDButton variant="primary" size="md" onClick={() => setOpen(true)}>
                View Education
              </ThreeDButton>
            </div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <ThreeDCard key={idx} tiltMax={12}>
                <div className="p-6 h-full rounded-2xl bg-[#141a1f] border border-border/60 hover:border-[#20b2a6]/40 transition-all duration-300 [transform-style:preserve-3d] flex flex-col justify-between">
                  <div>
                    {/* Floating Icon Base */}
                    <div className="w-12 h-12 rounded-xl bg-[#20b2a6]/10 flex items-center justify-center mb-5 [transform:translateZ(20px)]">
                      <item.icon className="w-6 h-6 text-[#20b2a6]" />
                    </div>
                    
                    <h3 className="text-lg font-display font-bold text-white mb-2.5 [transform:translateZ(30px)]">
                      {item.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed [transform:translateZ(10px)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ThreeDCard>
            ))}
          </div>

        </div>
      </div>

      {/* Tactile Animated Modal for Education */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#141a1f] border border-[#20b2a6]/20 p-8 shadow-2xl z-10"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-display font-extrabold text-white">
                  Education
                </h3>
                
                {/* Tactile Close Button */}
                <button
                  onClick={() => setOpen(false)}
                  className="p-2.5 rounded-xl bg-[#1f2830] border border-border/80 hover:border-[#20b2a6] hover:text-[#20b2a6] text-muted-foreground transition-all duration-300 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Education Timelines */}
              <div className="space-y-6">
                
                <div className="relative group overflow-visible">
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-[#0f1418] translate-y-1 translate-x-0.5" />
                  <div className="relative p-5 rounded-2xl bg-[#1f2830] border border-border/60 -translate-y-1 group-hover:-translate-y-1.5 transition-all duration-300">
                    <p className="font-display font-bold text-white text-base">
                      Diploma in Computer Engineering
                    </p>
                    <p className="text-sm text-[#20b2a6] mt-0.5">
                      Swarrnim Startup and Innovations University
                    </p>
                    <div className="inline-block px-3 py-1 mt-3 text-xs font-semibold rounded-full bg-[#f5a623]/10 text-[#f5a623] border border-[#f5a623]/20">
                      Recently Completed
                    </div>
                  </div>
                </div>

                <div className="relative group overflow-visible">
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-[#0f1418] translate-y-1 translate-x-0.5" />
                  <div className="relative p-5 rounded-2xl bg-[#1f2830] border border-border/60 -translate-y-1 group-hover:-translate-y-1.5 transition-all duration-300">
                    <p className="font-display font-bold text-white text-base">
                      10th SSC – Passed
                    </p>
                    <p className="text-sm text-[#20b2a6] mt-0.5">
                      Ramdev Vidyabhavan
                    </p>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
