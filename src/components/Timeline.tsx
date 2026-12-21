import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Users } from 'lucide-react';
import { TIMELINE, UI_TEXT, type Lang, type TimelineItem } from '../data/portfolio';

interface TimelineProps {
  lang: Lang;
}

const ICONS: Record<TimelineItem['icon'], typeof GraduationCap> = {
  graduation: GraduationCap,
  users: Users,
  calendar: Calendar,
};

export function Timeline({ lang }: TimelineProps) {
  return (
    <section id="trajetoria" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {UI_TEXT.timeline.eyebrow[lang]}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {UI_TEXT.timeline.heading[lang]}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            {UI_TEXT.timeline.subtitle[lang]}
          </p>
        </motion.div>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-cyan-500/40 before:to-transparent sm:before:left-6">
          {TIMELINE.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative pl-14 sm:pl-16"
              >
                <span className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-2xl border border-indigo-500/30 bg-white text-indigo-600 shadow-md shadow-indigo-500/10 dark:border-indigo-400/30 dark:bg-surface-900 dark:text-indigo-400 sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5" />
                </span>

                <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:border-indigo-400/50 dark:border-white/10 dark:bg-surface-900/70 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h3>
                    <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-300">
                      {item.period[lang]}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {item.description[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags[lang].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
