import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';
import { PROFILE, STATS, UI_TEXT, type Lang } from '../data/portfolio';

interface AboutProps {
  lang: Lang;
}

export function About({ lang }: AboutProps) {
  return (
    <section id="sobre" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {UI_TEXT.about.eyebrow[lang]}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {UI_TEXT.about.heading[lang]}
          </h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200/80 bg-white/80 p-7 shadow-sm backdrop-blur dark:border-white/10 dark:bg-surface-900/70 sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              {UI_TEXT.about.profileTag[lang]}
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {PROFILE.aboutTitle[lang]}
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE.aboutParagraphs[lang].map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Practical Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-white/80 to-cyan-500/10 p-7 shadow-sm dark:border-indigo-400/20 dark:from-indigo-500/15 dark:via-surface-900/80 dark:to-cyan-500/10 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                <Code2 className="h-3.5 w-3.5" />
                {UI_TEXT.about.practiceTag[lang]}
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {PROFILE.experienceTitle[lang]}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.experienceDescription[lang]}
              </p>
            </div>
            <div className="mt-6 border-t border-slate-200/70 pt-4 text-xs font-mono text-slate-500 dark:border-white/10 dark:text-slate-400">
              UFPE · Centro de Informática (CIn)
            </div>
          </motion.div>

          {/* Stats row */}
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400/50 dark:border-white/10 dark:bg-surface-900/70 lg:col-span-3"
            >
              <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {stat.label[lang]}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {stat.detail[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
