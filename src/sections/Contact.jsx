import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  ArrowUpRight,
  Download,
} from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/drive/folders/1PBDGA0lgc-r1K-icuj9V9YCzjrwMcO-U";

gsap.registerPlugin(ScrollTrigger);

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "changaniankur100@gmail.com",
    href: "mailto:changaniankur100@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9499606395",
    href: "tel:+919499606395",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Surat, Gujarat, India",
    href: null,
  },
];

const socialProfiles = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "ankur-changani",
    href: "https://www.linkedin.com/in/ankur-changani-3aaa38388/",
  },
  {
    icon: Github,
    label: "GitHub",
    handle: "@ankurchangani",
    href: "https://github.com/ankurchangani",
  },
];

export const Contact = () => {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact='reveal']",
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "Email service is not configured yet. Please email me directly at changaniankur100@gmail.com."
        );
      }

      const emailjs = (await import("@emailjs/browser")).default;

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully. I will get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS submission failure:", error);
      setSubmitStatus({
        type: "error",
        message:
          error?.text ||
          error?.message ||
          "Failed to send message. Please try emailing directly.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="space-y-4 max-w-2xl mb-14 md:mb-16">
          <span data-contact="reveal" className="editorial-kicker">
            Contact
          </span>
          <h2
            data-contact="reveal"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-foreground"
          >
            Let&apos;s build something{" "}
            <span className="font-serif italic font-normal text-accent">
              meaningful together.
            </span>
          </h2>
          <p
            data-contact="reveal"
            className="text-base text-muted-foreground leading-relaxed"
          >
            Interested in working together on a web application, frontend role,
            or AI automation project? Reach out directly via email or send a
            message below.
          </p>
        </div>

        {/* Two-Column Editorial Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-border">
          {/* Left Column — Direct Contact Details */}
          <div
            data-contact="reveal"
            className="lg:col-span-5 p-8 md:p-10 bg-card border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between gap-10"
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                  Direct Contact
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Prefer direct email? Click below to start a conversation.
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-5">
                  <a
                    href="mailto:changaniankur100@gmail.com"
                    className="editorial-btn-primary"
                  >
                    <Mail className="w-4 h-4" strokeWidth={1.75} />
                    <span>Email Me</span>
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
              </div>

              <div className="divide-y divide-border border-t border-b border-border">
                {contactDetails.map((item) => {
                  const inner = (
                    <div className="py-4 flex items-center gap-4">
                      <span className="w-10 h-10 border border-border bg-background flex items-center justify-center text-accent flex-shrink-0">
                        <item.icon className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-display uppercase tracking-[0.18em] text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block hover:text-accent transition-colors"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={item.label}>{inner}</div>
                  );
                })}
              </div>
            </div>

            {/* Social Profiles */}
            <div className="space-y-3">
              <p className="text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Profiles
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {socialProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 border border-border bg-background hover:border-accent hover:text-accent transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-display font-semibold">
                      <profile.icon className="w-4 h-4" strokeWidth={1.75} />
                      {profile.label}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors"
                      strokeWidth={1.75}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Contact Form */}
          <div data-contact="reveal" className="lg:col-span-7 p-8 md:p-10 bg-background">
            <h3 className="font-display text-lg font-bold tracking-tight text-foreground mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-card text-foreground placeholder:text-muted-foreground/60 border border-border focus:border-accent outline-none transition-colors text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-card text-foreground placeholder:text-muted-foreground/60 border border-border focus:border-accent outline-none transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or inquiry..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-card text-foreground placeholder:text-muted-foreground/60 border border-border focus:border-accent outline-none transition-colors resize-none text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="editorial-btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" strokeWidth={1.75} />
                  </>
                )}
              </button>

              {submitStatus.type && (
                <div
                  role="status"
                  className={`flex items-start gap-3 p-4 border text-sm ${
                    submitStatus.type === "success"
                      ? "bg-card border-accent text-foreground"
                      : "bg-card border-destructive text-destructive"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2
                      className="w-4 h-4 text-accent mt-0.5 flex-shrink-0"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <AlertCircle
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      strokeWidth={1.75}
                    />
                  )}
                  <p className="leading-relaxed">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
