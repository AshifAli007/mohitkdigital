import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";
import { profile } from "../data/profile";

function FloatingDots() {
  const dots = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 5,
    duration: Math.random() * 8 + 10,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute rounded-full bg-brand/20"
          style={{ left: `${dot.x}%`, top: `${dot.y}%`, width: dot.size, height: dot.size }}
          animate={{ y: [-20, 20, -20], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: dot.duration, delay: dot.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const socials = [
    { icon: FaLinkedinIn, href: profile.social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: profile.social.github, label: "GitHub" },
    { icon: FaEnvelope, href: `mailto:${profile.email}`, label: "Email" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <FloatingDots />
      <div className="relative z-10 mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center gap-12 md:gap-20 pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className="shrink-0">
          <div className="relative w-52 h-52 md:w-64 md:h-64">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand/25 to-brand/5" />
            <div className="absolute inset-2 rounded-full overflow-hidden bg-alt">
              <img
                src="/images/mohit-photo.png"
                alt="Mohit Kulkarni"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        <div className="text-center md:text-left">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-sm text-secondary tracking-wider uppercase mb-3">
            Hello, I&apos;m
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-3xl md:text-4xl lg:text-5xl font-light text-fg mb-4">
            {profile.name.split(" ")[0]} <span className="text-brand font-medium">{profile.name.split(" ").slice(1).join(" ")}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-sm md:text-base text-secondary max-w-lg leading-relaxed mb-6">
            {profile.tagline}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="flex items-center gap-4 justify-center md:justify-start">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-10 h-10 rounded-full border border-brand/30 flex items-center justify-center text-secondary hover:text-brand hover:border-brand transition-colors duration-200 cursor-pointer">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted hover:text-brand transition-colors cursor-pointer"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <HiChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
