import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Database,
  LineChart,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';

const ICONS: Record<SkillGroup['icon'], typeof Database> = {
  database: Database,
  brain: BrainCircuit,
  chart: LineChart,
  terminal: Terminal,
};

export function Skills() {
  return (
    <section id="habilidades" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            02. Stack &amp; Competências
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Habilidades Técnicas
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Ferramentas, linguagens, frameworks e metodologias aplicadas na
            construção de modelos preditivos, análises estatísticas e soluções
            de dados ponta a ponta.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[group.icon];
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-surface-900/70 sm:p-7"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${group.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/70 pt-5 dark:border-white/10">
                  {group.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition group-hover:border-indigo-500/25 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
