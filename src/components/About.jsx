import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { profile, education, certifications } from "../data/profile";

export default function About() {
  const [ref, isInView] = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-alt-blend">
      <div className="mx-auto max-w-6xl px-6" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-light text-fg mb-1">About</h2>
          <div className="w-12 h-0.5 bg-brand mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="space-y-4">
            <p className="text-sm leading-relaxed text-secondary">{profile.bio}</p>
            <p className="text-sm leading-relaxed text-secondary">
              My work spans government agencies, research institutions, and private companies, where I&apos;ve consistently improved digital experiences through usability testing, heuristic evaluation, and user-centered design methodology. I believe great design is invisible — it just works.
            </p>
            <p className="text-sm leading-relaxed text-secondary">
              When I&apos;m not designing, you&apos;ll find me exploring new tools, staying current with WCAG standards, and finding ways to make the web more accessible for everyone.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="space-y-8">
            <div>
              <h3 className="text-xs font-semibold tracking-wider uppercase text-brand mb-3">Education</h3>
              <div className="rounded-lg p-5 shadow-sm bg-card">
                <p className="text-sm font-medium text-fg">{education.degree}</p>
                <p className="text-xs text-secondary mt-1">{education.school} — {education.graduation}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {education.coursework.map((c) => (
                    <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-brand/10 text-brand font-medium">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider uppercase text-brand mb-3">Certifications</h3>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div key={cert} className="rounded-lg px-5 py-3 shadow-sm bg-card">
                    <p className="text-xs text-secondary">{cert}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
