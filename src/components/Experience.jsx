import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { experience } from "../data/profile";

function ExperienceCard({ item, index }) {
  const [ref, isInView] = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-brand/20 border-2 border-brand" />
      {index < experience.length - 1 && (
        <div className="absolute left-[5px] top-4 w-px h-full bg-brand/15" />
      )}

      <div className="rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 bg-card">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <div className="flex items-start gap-3">
            {item.logo && (
              <img
                src={item.logo}
                alt={item.company}
                className="w-8 h-8 rounded object-contain shrink-0 mt-0.5"
              />
            )}
            <div>
              <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
              <p className="text-xs text-brand font-medium mt-0.5">{item.company}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[11px] text-muted font-medium">{item.period}</p>
            <p className="text-[10px] text-muted">{item.location}</p>
          </div>
        </div>
        <ul className="space-y-2">
          {item.bullets.map((bullet, i) => (
            <li key={i} className="text-xs leading-relaxed text-secondary pl-3 relative before:absolute before:left-0 before:top-[7px] before:w-1 before:h-1 before:rounded-full before:bg-brand/40">
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [ref, isInView] = useScrollReveal();

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-light text-fg mb-1">Experience</h2>
          <div className="w-12 h-0.5 bg-brand mb-10" />
        </motion.div>
        <div>
          {experience.map((item, i) => (
            <ExperienceCard key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
