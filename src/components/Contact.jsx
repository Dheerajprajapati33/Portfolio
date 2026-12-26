import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  Send,
  Award,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { LinkedInIcon, InstagramIcon } from './BrandIcons';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const socialLinks = [
    { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
    { icon: Phone, href: profile.telHref, label: 'Phone' },
    { icon: LinkedInIcon, href: profile.socials.linkedin, label: 'LinkedIn' },
    { icon: InstagramIcon, href: profile.socials.instagram, label: 'Instagram' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message:
          'Contact form is not configured yet. Please reach out directly via email or LinkedIn.',
      });
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      setStatus({
        type: 'success',
        message: 'Message sent successfully! Thank you for reaching out — I will respond shortly.',
      });
      formRef.current.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      const detail = err?.text || err?.message;
      setStatus({
        type: 'error',
        message: detail
          ? `Failed to send message: ${detail}`
          : 'Failed to send message. Please try again or email me directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative bg-[#FAF3EB] bg-depot-ambient py-16 px-4 transition-colors duration-300 dark:bg-[#141622] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E27657]">
            Get In Touch
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1F2E5C] dark:text-[#F6EDE1] sm:text-4xl">
            Contact <span className="text-[#E27657]">Me</span>
          </h2>
        </motion.div>

        {/* Social Icons */}
        <div className="mb-10 flex flex-wrap justify-center gap-3.5 sm:gap-5">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={label === 'Email' || label === 'Phone' ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.08, y: -3 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8D5C4] bg-[#FFFBF6] text-[#1F2E5C] shadow-sm transition hover:border-[#E27657] hover:bg-[#E27657] hover:text-white hover:shadow-md hover:shadow-[#E27657]/20 dark:border-slate-800 dark:bg-[#1A1D2B] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:bg-[#E27657] sm:h-13 sm:w-13"
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          ))}
        </div>

        {/* EmailJS Contact Form */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-[#E8D5C4] bg-[#FFFBF6] p-6 shadow-sm dark:border-slate-800 dark:bg-[#1A1D2B] sm:p-10"
        >
          <input type="hidden" name="title" value="Portfolio Contact" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1F2E5C]/80 dark:text-slate-300">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="John Doe"
                className="w-full rounded-xl border border-[#E8D5C4] bg-[#FAF3EB]/70 px-4 py-3 text-sm text-[#1F2E5C] placeholder-slate-400 outline-none transition focus:border-[#E27657] focus:bg-white focus:ring-2 focus:ring-[#E27657]/20 dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:placeholder-slate-500 dark:focus:border-[#E27657] dark:focus:bg-[#141622]"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1F2E5C]/80 dark:text-slate-300">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="name@company.com"
                className="w-full rounded-xl border border-[#E8D5C4] bg-[#FAF3EB]/70 px-4 py-3 text-sm text-[#1F2E5C] placeholder-slate-400 outline-none transition focus:border-[#E27657] focus:bg-white focus:ring-2 focus:ring-[#E27657]/20 dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:placeholder-slate-500 dark:focus:border-[#E27657] dark:focus:bg-[#141622]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1F2E5C]/80 dark:text-slate-300">
              Your Message
            </label>
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Write your message here..."
              className="w-full rounded-xl border border-[#E8D5C4] bg-[#FAF3EB]/70 px-4 py-3 text-sm text-[#1F2E5C] placeholder-slate-400 outline-none transition focus:border-[#E27657] focus:bg-white focus:ring-2 focus:ring-[#E27657]/20 dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:placeholder-slate-500 dark:focus:border-[#E27657] dark:focus:bg-[#141622]"
            />
          </div>

          {status.message && (
            <div
              className={`mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                status.type === 'success'
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E27657] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E27657]/25 transition hover:bg-[#cf6243] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            <Link
              to="/achievements"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8D5C4] bg-[#FAF3EB] px-6 py-3.5 text-sm font-semibold text-[#1F2E5C] transition hover:border-[#E27657] hover:bg-[#E27657]/10 hover:text-[#C95232] dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:bg-[#E27657]/15 sm:w-auto"
            >
              <Award className="h-4 w-4 text-[#E27657]" />
              View Achievements
            </Link>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
