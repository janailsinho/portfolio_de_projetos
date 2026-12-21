import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Github,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  UI_TEXT,
  type Lang,
  type Project,
  type ProjectCategoryId,
} from '../data/portfolio';

interface ProjectsProps {
  lang: Lang;
}

const getCategoryLabel = (id: ProjectCategoryId, lang: Lang) =>
  PROJECT_CATEGORIES.find((cat) => cat.id === id)?.label[lang] ?? id;

export function Projects({ lang }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategoryId>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(selectedCategory),
        );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section id="projetos" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              {UI_TEXT.projects.eyebrow[lang]}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {UI_TEXT.projects.heading[lang]}
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-600 dark:text-slate-400">
              {UI_TEXT.projects.subtitle[lang]}
            </p>
          </div>
        </motion.div>

        {/* Filter pills */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar projetos por categoria"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isSelected
                    ? 'text-white'
                    : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-indigo-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/25"
                  />
                )}
                {category.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400/50 hover:shadow-2xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-surface-900/75"
              >
                {/* Cover image */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 text-left dark:bg-surface-800"
                  aria-label={`${UI_TEXT.projects.details[lang]}: ${project.title[lang]}`}
                >
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md border border-white/20 bg-slate-950/60 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md"
                      >
                        {getCategoryLabel(cat, lang)}
                      </span>
                    ))}
                    {project.note && (
                      <span className="rounded-md border border-amber-300/30 bg-amber-500/30 px-2.5 py-0.5 text-[11px] font-medium text-amber-100 backdrop-blur-md">
                        {project.note[lang]}
                      </span>
                    )}
                  </div>
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription[lang]}
                  </p>

                  {/* Tech tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2.5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {UI_TEXT.projects.details[lang]}
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-surface-900"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={UI_TEXT.projects.close[lang]}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur transition hover:bg-slate-950/85"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200 dark:bg-surface-800">
                <img
                  src={activeProject.image}
                  alt={activeProject.title[lang]}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {activeProject.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md border border-white/25 bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur"
                      >
                        {getCategoryLabel(cat, lang)}
                      </span>
                    ))}
                    {activeProject.note && (
                      <span className="rounded-md border border-amber-300/40 bg-amber-500/30 px-2.5 py-0.5 text-xs font-medium text-amber-100 backdrop-blur">
                        {activeProject.note[lang]}
                      </span>
                    )}
                  </div>
                  <h3
                    id="modal-title"
                    className="font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {activeProject.title[lang]}
                  </h3>
                </div>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {UI_TEXT.projects.modalAbout[lang]}
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeProject.fullDescription[lang]}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {UI_TEXT.projects.modalTools[lang]}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
                  >
                    {UI_TEXT.projects.close[lang]}
                  </button>
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500"
                  >
                    <Github className="h-4 w-4" />
                    {UI_TEXT.projects.viewRepo[lang]}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
