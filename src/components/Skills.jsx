import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { skills } from "../data/profile";

function SkillGroup({ title, items, index }) {
  const [ref, isInView] = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 bg-card"
    >
      <h3 className="text-xs font-semibold tracking-wider uppercase text-brand mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span key={skill} className="text-[11px] px-3 py-1.5 rounded-full font-medium text-secondary hover:text-brand transition-colors duration-200 bg-alt">
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, isInView] = useScrollReveal();

  return (
    <section className="py-24 bg-alt-blend">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-light text-fg mb-1">Skills</h2>
          <div className="w-12 h-0.5 bg-brand mb-10" />
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6">
          {Object.entries(skills).map(([title, items], i) => (
            <SkillGroup key={title} title={title} items={items} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
