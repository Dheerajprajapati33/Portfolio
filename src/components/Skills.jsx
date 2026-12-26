import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import { skills, techBadges, education } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#FAF3EB] bg-depot-ambient py-16 px-4 transition-colors duration-300 dark:bg-[#141622] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E27657]">
            Capabilities &amp; Background
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-4xl">
            Skills &amp; <span className="text-[#E27657]">Education</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Animated Skill Bars + Tech Badges */}
          <div className="space-y-8 lg:col-span-6">
            <div className="rounded-3xl border border-[#E8D5C4] bg-[#FFFBF6] p-6 shadow-sm dark:border-slate-800 dark:bg-[#1A1D2B] sm:p-8">
              <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1]">
                <Sparkles className="h-5 w-5 text-[#E27657]" />
                Technical Proficiency
              </h3>
              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium text-[#1F2E5C] dark:text-slate-200">{skill.name}</span>
                      <span className="font-semibold text-[#E27657]">{skill.progress}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#E8D5C4] bg-[#FAF3EB] dark:border-slate-700 dark:bg-[#141622]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.progress}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.85, delay: index * 0.07, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#E27657] to-[#E0A93B]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Tech Stack Pills */}
            <div className="rounded-3xl border border-[#E8D5C4] bg-[#FFFBF6] p-6 shadow-sm dark:border-slate-800 dark:bg-[#1A1D2B]">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tech Stack &amp; Tools
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {techBadges.map((badge) => (
                  <motion.span
                    key={badge}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="cursor-default rounded-xl border border-[#E8D5C4] bg-[#FAF3EB] px-3.5 py-2 text-xs font-medium text-[#1F2E5C] transition hover:border-[#E27657] hover:bg-[#E27657]/10 hover:text-[#C95232] dark:border-slate-700 dark:bg-[#141622] dark:text-slate-200 dark:hover:border-[#E27657] dark:hover:bg-[#E27657]/15 dark:hover:text-[#F6EDE1]"
                  >
                    {badge}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Education Timeline */}
          <div className="rounded-3xl border border-[#E8D5C4] bg-[#FFFBF6] p-6 shadow-sm dark:border-slate-800 dark:bg-[#1A1D2B] sm:p-8 lg:col-span-6">
            <h3 className="mb-8 flex items-center gap-2 text-xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1]">
              <GraduationCap className="h-5 w-5 text-[#E27657]" />
              Educational Qualifications
            </h3>

            <div className="relative space-y-6 border-l-2 border-[#E27657]/35 pl-5 dark:border-[#E27657]/30 sm:pl-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="relative rounded-2xl border border-[#E8D5C4] bg-[#FAF3EB]/70 p-4 transition hover:border-[#E27657]/60 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#141622]/75 dark:hover:border-[#E27657]/50 dark:hover:bg-[#141622] sm:p-5"
                >
                  {/* Timeline node */}
                  <span className="absolute -left-[29px] top-6 h-4 w-4 rounded-full border-2 border-[#FFFBF6] bg-[#E27657] shadow-sm dark:border-[#1A1D2B] sm:-left-[33px]" />
                  <span className="inline-block rounded-md border border-[#E27657]/30 bg-[#E27657]/10 px-2.5 py-1 text-xs font-semibold text-[#C95232] dark:border-[#E27657]/35 dark:bg-[#E27657]/15 dark:text-[#F6EDE1]">
                    {edu.period}
                  </span>
                  <h4 className="mt-2.5 text-lg font-bold text-[#1F2E5C] dark:text-[#F6EDE1]">{edu.degree}</h4>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{edu.institution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
