import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Cpu,
  BarChart3,
} from 'lucide-react';
import { PROFILE, RESUME_URL, UI_TEXT, type Lang } from '../data/portfolio';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40"
    >
      {/* Subtle background grid & glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-70 dark:bg-grid-dark dark:opacity-100" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-600/20" />
      <div className="pointer-events-none absolute right-0 top-40 -z-10 h-[360px] w-[360px] rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/10" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.badge[lang]}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem]">
            {PROFILE.heroTitle[lang]}{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-violet-500 bg-clip-text text-transparent">
              {PROFILE.heroHighlight[lang]}
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {PROFILE.heroSubtitle[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/40"
            >
              {UI_TEXT.hero.exploreProjects[lang]}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-700 backdrop-blur transition hover:bg-indigo-500/20 dark:border-indigo-400/30 dark:text-indigo-200"
            >
              <FileText className="h-4 w-4" />
              {UI_TEXT.resumeBtn[lang]}
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-indigo-400/60 dark:hover:bg-white/10"
            >
              {UI_TEXT.hero.contactMe[lang]}
            </a>
          </div>

          {/* Quick socials */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider">
              <GraduationCap className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
              {PROFILE.role[lang]}
            </span>
            <span className="hidden h-4 w-px bg-slate-300 dark:bg-white/15 sm:block" />
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="E-mail"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.12 }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5"
        >
          <div className="relative rounded-3xl bg-gradient-to-br from-indigo-500/40 via-cyan-400/30 to-violet-500/40 p-[2px] shadow-2xl shadow-indigo-500/20">
            <div className="overflow-hidden rounded-[22px] bg-slate-100 dark:bg-surface-900">
              <img
                src={PROFILE.photo}
                alt={`Foto de ${PROFILE.name}`}
                className="aspect-square w-full object-cover object-top transition duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Floating badge 1 */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-4 top-8 hidden items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-surface-900/90 sm:flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
              <Cpu className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Deep Learning
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                PyTorch &amp; TensorFlow
              </p>
            </div>
          </motion.div>

          {/* Floating badge 2 */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.4,
            }}
            className="absolute -right-4 bottom-8 hidden items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-surface-900/90 sm:flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
              <BarChart3 className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                {lang === 'pt' ? 'Ciência de Dados' : 'Data Science'}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Python, SQL &amp; ML
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
