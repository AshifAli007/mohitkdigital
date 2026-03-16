import { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { profile } from "../data/profile";

export default function Contact() {
  const [ref, isInView] = useScrollReveal();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-alt-blend">
      <div className="mx-auto max-w-3xl px-6" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-light text-fg mb-1">Contact</h2>
          <div className="w-12 h-0.5 bg-brand mb-6" />
          <p className="text-sm text-secondary mb-8">
            Feel free to contact me at{" "}
            <a href={`mailto:${profile.email}`} className="text-brand hover:underline cursor-pointer">{profile.email}</a>
            {" "}or drop me a message using the contact form below:
          </p>
        </motion.div>

        <motion.form initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input type="text" placeholder="Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand/50 text-fg bg-card border border-transparent transition-colors" />
            <input type="email" placeholder="Email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand/50 text-fg bg-card border border-transparent transition-colors" />
          </div>
          <textarea placeholder="Message" required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 rounded-lg text-sm shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand/50 text-fg bg-card border border-transparent transition-colors" />
          <button type="submit" className="px-6 py-2.5 bg-brand text-white text-sm font-medium rounded-full hover:bg-brand-dark transition-colors duration-200 shadow-sm cursor-pointer">
            {submitted ? "Sent!" : "Send"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export function Footer() {
  const socials = [
    { icon: FaLinkedinIn, href: profile.social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: profile.social.github, label: "GitHub" },
    { icon: FaEnvelope, href: `mailto:${profile.email}`, label: "Email" },
  ];

  return (
    <footer className="py-8 bg-alt border-t border-base">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-muted hover:text-brand transition-colors cursor-pointer">
                <Icon className="w-4 h-4" />
              </a>
            ))}
            <span className="text-xs text-muted ml-2">{profile.email}</span>
          </div>
          <p className="text-[11px] text-muted">&copy; {new Date().getFullYear()} {profile.name}. Designed and built by me.</p>
        </div>
      </div>
    </footer>
  );
}
