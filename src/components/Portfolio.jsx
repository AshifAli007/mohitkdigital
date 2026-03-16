import { motion } from "framer-motion";
import { HiExternalLink } from "react-icons/hi";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { projects } from "../data/profile";

function ProjectCard({ project, index }) {
  const [ref, isInView] = useScrollReveal();
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8 md:gap-12`}
    >
      <div className="w-full md:w-1/2">
        <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-alt">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </div>

      <div className={`w-full md:w-1/2 ${isEven ? "" : "md:text-right"}`}>
        <h3 className="text-lg font-medium text-fg mb-3">{project.title}</h3>
        <p className="text-sm text-secondary leading-relaxed mb-5">{project.description}</p>
        <div className={`flex flex-wrap gap-3 mb-4 ${isEven ? "" : "md:justify-end"}`}>
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] font-medium tracking-wider uppercase text-muted">{tag}</span>
          ))}
        </div>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline cursor-pointer ${isEven ? "" : "md:justify-end"}`}
          >
            View Live Site <HiExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [ref, isInView] = useScrollReveal();

  return (
    <section id="portfolio" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-light text-fg mb-1">Selected Portfolio Projects</h2>
          <div className="w-12 h-0.5 bg-brand mb-14" />
        </motion.div>
        <div className="space-y-20">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
