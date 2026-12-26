import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Award, ExternalLink, ArrowLeft, Search } from 'lucide-react';
import { certificates } from '../data/portfolioData';

export default function Achievements() {
  const [query, setQuery] = useState('');

  const filtered = certificates.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.issuer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#FAF3EB] bg-depot-ambient pt-24 pb-20 px-4 transition-colors duration-300 dark:bg-[#141622] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E8D5C4] bg-[#FFFBF6] px-4 py-2 text-sm font-medium text-[#1F2E5C] shadow-2xs transition hover:border-[#E27657] hover:text-[#E27657] dark:border-slate-800 dark:bg-[#1A1D2B] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:text-[#E27657]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search certificates..."
              className="w-full rounded-xl border border-[#E8D5C4] bg-[#FFFBF6] py-2.5 pl-10 pr-4 text-sm text-[#1F2E5C] placeholder-slate-400 shadow-2xs outline-none focus:border-[#E27657] dark:border-slate-800 dark:bg-[#1A1D2B] dark:text-[#F6EDE1] dark:placeholder-slate-500 dark:focus:border-[#E27657]"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E27657]">
            Certifications &amp; Milestones
          </span>
          <h1 className="mt-2 text-3xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-5xl">
            My <span className="text-[#E27657]">Achievements</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Tilt
                tiltMaxAngleX={4}
                tiltMaxAngleY={4}
                glareEnable={true}
                glareMaxOpacity={0.05}
                glareColor="#E27657"
                className="h-full"
              >
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#E8D5C4] bg-[#FFFBF6] p-6 shadow-sm transition hover:border-[#E27657]/60 hover:shadow-lg hover:shadow-[#E27657]/10 dark:border-slate-800 dark:bg-[#1A1D2B] dark:hover:border-[#E27657]/50 dark:hover:shadow-[#E27657]/5"
                >
                  <div>
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E27657]/25 bg-[#E27657]/10 text-[#E27657]">
                      <Award className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-[#1F2E5C] transition group-hover:text-[#E27657] dark:text-[#F6EDE1] dark:group-hover:text-[#E27657]">
                      {cert.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{cert.issuer}</p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E27657]">
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
