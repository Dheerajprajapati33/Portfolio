import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#E8D5C4]/60 bg-[#FAF3EB] py-16 px-4 transition-colors duration-300 dark:border-slate-800/70 dark:bg-[#141622] sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E27657]">
            Work History
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-4xl">
            Professional <span className="text-[#E27657]">Experience</span>
          </h2>
        </motion.div>

        <div className="mx-auto max-w-4xl space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="rounded-3xl border border-[#E8D5C4] bg-[#FFFBF6] p-6 shadow-sm transition hover:border-[#E27657]/50 dark:border-slate-800 dark:bg-[#1A1D2B] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E27657]/12 text-[#E27657]">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-xl">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        Current
                      </span>
                    )}
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E27657] underline-offset-4 hover:underline"
                      >
                        Live site here
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="pl-11.5 text-sm font-medium italic text-slate-600 dark:text-slate-300">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pl-11.5 text-xs text-slate-500 dark:text-slate-400 sm:flex-col sm:items-end sm:gap-1.5 sm:pl-0">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F2E5C] dark:text-[#F6EDE1]">
                    <Calendar className="h-3.5 w-3.5 text-[#E27657]" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1 italic">
                    <MapPin className="h-3.5 w-3.5 text-[#E0A93B]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-[#E8D5C4]/70 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E27657]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.projects && exp.projects.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Projects:
                  </span>
                  {exp.projects.map((proj) => (
                    <span
                      key={proj}
                      className="rounded-full border border-[#E8D5C4] bg-[#FAF3EB] px-3 py-1 text-xs font-medium text-[#1F2E5C] dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1]"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
