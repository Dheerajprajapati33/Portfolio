import { useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ExternalLink, Clock } from 'lucide-react';
import { projects } from '../data/portfolioData';

const categories = ['All', 'React Native', 'React', 'JavaScript'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative bg-[#FFFBF6] py-16 px-4 transition-colors duration-300 dark:bg-[#181B28] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E27657]">
            My Work
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-4xl">
            Featured <span className="text-[#E27657]">Projects</span>
          </h2>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-[#E27657] text-white shadow-md shadow-[#E27657]/25'
                  : 'border border-[#E8D5C4] bg-[#FAF3EB] text-[#1F2E5C] hover:border-[#E27657] hover:text-[#E27657] dark:border-slate-700 dark:bg-[#1A1D2B] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:text-[#E27657]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <Tilt
                tiltMaxAngleX={4}
                tiltMaxAngleY={4}
                glareEnable={true}
                glareMaxOpacity={0.05}
                glareColor="#E27657"
                scale={1.01}
                className="h-full"
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8D5C4] bg-white shadow-sm transition hover:border-[#E27657]/60 hover:shadow-xl hover:shadow-[#E27657]/10 dark:border-slate-800 dark:bg-[#1A1D2B] dark:hover:border-[#E27657]/50 dark:hover:shadow-[#E27657]/5">
                  <div className="relative h-48 overflow-hidden bg-[#FAF3EB] dark:bg-[#141622]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[#E27657]/25 bg-[#E27657]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#C95232] dark:border-[#E27657]/30 dark:bg-[#E27657]/15 dark:text-[#F6EDE1]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1]">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:flex-nowrap sm:gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E27657] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#cf6243]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {project.liveLabel || 'Live View'}
                        </a>
                      ) : project.isPlayStore ? (
                        <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E27657]/30 bg-[#E27657]/10 px-4 py-2.5 text-xs font-semibold text-[#C95232] dark:border-[#E27657]/30 dark:bg-[#E27657]/15 dark:text-[#F6EDE1]">
                          Play Store App
                        </span>
                      ) : (
                        <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E8D5C4] bg-[#FAF3EB] px-4 py-2.5 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-[#141622] dark:text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          In Progress
                        </span>
                      )}

                      {project.secondaryUrl && (
                        <a
                          href={project.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E27657]/40 bg-[#FAF3EB] px-4 py-2.5 text-xs font-semibold text-[#C95232] transition hover:bg-[#E27657] hover:text-white dark:border-[#E27657]/40 dark:bg-[#141622] dark:text-[#F6EDE1] dark:hover:bg-[#E27657]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {project.secondaryLabel || 'Play Store'}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
