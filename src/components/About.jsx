import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { User, Phone, MapPin, Mail, GraduationCap } from 'lucide-react';
import { profile, projects } from '../data/portfolioData';

export default function About() {
  const details = [
    { icon: User, label: 'Name', value: profile.name },
    { icon: Phone, label: 'Phone', value: profile.phone },
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: Mail, label: 'Email', value: profile.email },
    { icon: GraduationCap, label: 'Education', value: profile.educationSummary },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-[#FFFBF6] py-16 px-4 transition-colors duration-300 dark:bg-[#181B28] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E27657]">
            Get To Know Me
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-4xl">
            About <span className="text-[#E27657]">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Bento Card: Avatar + Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <Tilt
              tiltMaxAngleX={4}
              tiltMaxAngleY={4}
              glareEnable={true}
              glareMaxOpacity={0.05}
              glareColor="#E27657"
              className="h-full"
            >
              <div className="flex h-full flex-col items-center rounded-3xl border border-[#E8D5C4] bg-[#FAF3EB]/75 p-6 text-center shadow-sm dark:border-slate-800 dark:bg-[#1A1D2B] sm:p-8">
                <div className="relative mb-5">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#E27657] to-[#E0A93B] opacity-35 blur-md" />
                  <img
                    src={profile.images.about}
                    alt="About Dheeraj"
                    className="relative h-28 w-28 rounded-full border-2 border-[#E27657] object-cover shadow-md sm:h-36 sm:w-36"
                  />
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {profile.aboutShort}
                </p>

                <div className="mt-6 w-full space-y-2.5 text-left">
                  {details.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-xl border border-[#E8D5C4]/80 bg-white px-4 py-2.5 shadow-2xs dark:border-slate-800 dark:bg-[#141622]/80"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#E27657]" />
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {label}
                        </p>
                        <p className="break-words text-sm font-medium text-[#1F2E5C] dark:text-[#F6EDE1]">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt>
          </motion.div>

          {/* Right Bento Card: Detailed Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-3xl border border-[#E8D5C4] bg-[#FAF3EB]/75 p-6 shadow-sm dark:border-slate-800 dark:bg-[#1A1D2B] sm:p-10 lg:col-span-7"
          >
            <div>
              <h3 className="text-2xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1]">
                Crafting Clean Code &amp;{' '}
                <span className="bg-gradient-to-r from-[#E27657] to-[#E0A93B] bg-clip-text text-transparent">
                  Scalable Web Experiences
                </span>
              </h3>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
                {profile.aboutLong.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E8D5C4] bg-white p-4 text-center shadow-2xs dark:border-slate-800 dark:bg-[#141622]/80">
                <p className="text-2xl font-bold text-[#E27657]">{projects.length}+</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Projects Built</p>
              </div>
              <div className="rounded-2xl border border-[#E8D5C4] bg-white p-4 text-center shadow-2xs dark:border-slate-800 dark:bg-[#141622]/80">
                <p className="text-2xl font-bold text-[#E0A93B]">10+</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Certifications</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-[#E8D5C4] bg-white p-4 text-center shadow-2xs dark:border-slate-800 dark:bg-[#141622]/80 sm:col-span-1">
                <p className="text-2xl font-bold text-[#1F2E5C] dark:text-[#8FC3E6]">Full Stack</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Web &amp; App Developer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
