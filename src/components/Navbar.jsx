import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiSun, HiMoon, HiMenuAlt3, HiX, HiDownload } from "react-icons/hi";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ isDark, setIsDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/80 backdrop-blur-lg shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16">
        <button onClick={() => handleClick("#home")} className="text-lg font-semibold tracking-widest text-brand cursor-pointer">
          MOHIT
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleClick(href)}
              className={`text-xs font-medium tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                activeSection === href.slice(1) ? "text-brand" : "text-secondary hover:text-brand"
              }`}
            >
              {label}
            </button>
          ))}

          <a
            href="/resume.pdf"
            download="Mohit_Kulkarni_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium tracking-wider uppercase rounded-full border border-brand text-brand hover:bg-brand hover:text-white transition-all duration-200 cursor-pointer"
          >
            <HiDownload className="w-3.5 h-3.5" />
            Resume
          </a>

          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full bg-alt transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {isDark ? <HiSun className="w-4 h-4 text-amber-400" /> : <HiMoon className="w-4 h-4 text-secondary" />}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <a
            href="/resume.pdf"
            download="Mohit_Kulkarni_Resume.pdf"
            className="p-2 text-brand cursor-pointer"
            aria-label="Download resume"
          >
            <HiDownload className="w-5 h-5" />
          </a>
          <button onClick={() => setIsDark(!isDark)} className="p-2 rounded-full cursor-pointer" aria-label="Toggle theme">
            {isDark ? <HiSun className="w-4 h-4 text-amber-400" /> : <HiMoon className="w-4 h-4 text-secondary" />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-fg cursor-pointer" aria-label="Toggle menu">
            {mobileOpen ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-t border-base"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map(({ label, href }) => (
                <button key={href} onClick={() => handleClick(href)} className="text-sm font-medium text-secondary hover:text-brand text-left cursor-pointer">
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
