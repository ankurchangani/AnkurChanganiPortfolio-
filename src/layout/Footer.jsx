import React from "react";
import { Github, Linkedin, ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ankur-changani-3aaa38388/",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/ankurchangani",
    label: "GitHub",
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Identity */}
          <div className="space-y-1">
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-foreground hover:text-accent transition-colors"
            >
              Ankur Changani<span className="text-accent">.</span>
            </a>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Front-End Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-border text-xs font-display font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-accent hover:border-accent transition-colors"
              >
                <social.icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{social.label}</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          <p>© {currentYear} Ankur Changani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
