import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ThreeDButton } from "@/components/ThreeDButton";
import { ThreeDCard } from "@/components/ThreeDCard";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "changaniankur100@gmail.com",
    href: "mailto:changaniankur100@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "9499606395",
    href: "tel:9499606395",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Surat Gujarat, India",
    href: "#",
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null, // 'success' | 'error'
    message: "",
  });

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
          "EmailJS configuration variables are missing. Please check your .env variables."
        );
      }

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
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS submission failure:", error);
      setSubmitStatus({
        type: "error",
        message:
          error?.text ||
          error?.message ||
          "Failed to send message. Please check connection and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 relative bg-[#0f1418] overflow-hidden">
      {/* Background glow ornaments */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#f5a623]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#20b2a6] font-display text-sm font-bold tracking-wider uppercase">
            Get In Touch
          </span>
          
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mt-4 mb-6 text-white">
            Let's build{" "}
            <span className="font-serif italic font-normal text-muted-foreground">
              something great.
            </span>
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Left Block - Interactive Contact Form Card */}
          <div className="h-full">
            <ThreeDCard tiltMax={6} className="h-full">
              <div className="glass p-8 rounded-3xl border border-border/80 bg-[#141a1f]/80 [transform-style:preserve-3d] shadow-2xl h-full flex flex-col justify-between">
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  
                  <div className="[transform:translateZ(20px)]">
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-white mb-2 font-display"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your name..."
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#1a2329] text-white rounded-xl border border-border/80 focus:border-[#20b2a6] outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] focus:ring-1 focus:ring-[#20b2a6]/30"
                    />
                  </div>

                  <div className="[transform:translateZ(25px)]">
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-white mb-2 font-display"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#1a2329] text-white rounded-xl border border-border/80 focus:border-[#20b2a6] outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] focus:ring-1 focus:ring-[#20b2a6]/30"
                    />
                  </div>

                  <div className="[transform:translateZ(30px)]">
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-white mb-2 font-display"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#1a2329] text-white rounded-xl border border-border/80 focus:border-[#20b2a6] outline-none transition-all resize-none shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] focus:ring-1 focus:ring-[#20b2a6]/30"
                    />
                  </div>

                  {/* Tactile Form Submit Button */}
                  <div className="[transform:translateZ(35px)]">
                    <ThreeDButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>Sending...</>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5 ml-1" />
                        </>
                      )}
                    </ThreeDButton>
                  </div>

                  {/* Submission Success/Error Alert with Smooth Transitions */}
                  <AnimatePresence>
                    {submitStatus.type && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`flex items-center gap-3 p-4 rounded-xl border [transform:translateZ(40px)] ${
                          submitStatus.type === "success"
                            ? "bg-green-500/10 border-green-500/20 text-green-400"
                            : "bg-red-500/10 border-red-500/20 text-red-400"
                        }`}
                      >
                        {submitStatus.type === "success" ? (
                          <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        )}
                        <p className="text-sm font-medium leading-relaxed">
                          {submitStatus.message}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </form>

              </div>
            </ThreeDCard>
          </div>

          {/* Right Block - Info Cards & Cards grid */}
          <div className="flex flex-col justify-between h-full">
            <ThreeDCard tiltMax={5} className="h-full">
              <div className="glass rounded-3xl p-8 border border-border/80 bg-[#141a1f]/80 [transform-style:preserve-3d] shadow-2xl h-full flex flex-col justify-center">
                
                <h3 className="text-xl font-display font-extrabold text-white mb-8 [transform:translateZ(20px)]">
                  Contact Information
                </h3>

                <div className="space-y-5 [transform:translateZ(30px)]">
                  {contactInfo.map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      className="flex items-center gap-4.5 p-4 rounded-2xl bg-[#1a2329]/50 border border-border/40 hover:bg-[#1a2329] hover:border-[#20b2a6]/40 transition-all duration-300 group"
                    >
                      {/* Tactile Icon container */}
                      <div className="w-12 h-12 rounded-xl bg-[#20b2a6]/10 flex items-center justify-center group-hover:bg-[#20b2a6]/20 group-hover:scale-110 transition-all duration-300">
                        <item.icon className="w-5 h-5 text-[#20b2a6]" />
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          {item.label}
                        </div>
                        <div className="text-base font-display font-bold text-white mt-0.5">
                          {item.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

              </div>
            </ThreeDCard>
          </div>

        </div>
      </div>
    </section>
  );
};
