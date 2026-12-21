import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { PROFILE, UI_TEXT, type Lang } from '../data/portfolio';

interface ContactProps {
  lang: Lang;
}

export function Contact({ lang }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const links = [
    {
      label: 'LinkedIn',
      handle: 'in/janailson',
      href: PROFILE.socials.linkedin,
      icon: Linkedin,
      color: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
    },
    {
      label: 'GitHub',
      handle: '@janailsinho',
      href: PROFILE.socials.github,
      icon: Github,
      color: 'text-slate-900 dark:text-white bg-slate-500/10',
    },
    {
      label: 'Instagram',
      handle: '@janai1s0n',
      href: PROFILE.socials.instagram,
      icon: Instagram,
      color: 'text-pink-600 dark:text-pink-400 bg-pink-500/10',
    },
    {
      label: 'WhatsApp',
      handle: PROFILE.phone,
      href: PROFILE.socials.whatsapp,
      icon: MessageCircle,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
    },
  ];

  return (
    <section id="contato" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] border border-indigo-500/20 bg-gradient-to-br from-indigo-600/10 via-white/90 to-cyan-500/10 p-8 shadow-xl shadow-indigo-500/5 dark:border-white/10 dark:from-indigo-500/15 dark:via-surface-900/90 dark:to-cyan-500/10 sm:p-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                {UI_TEXT.contact.eyebrow[lang]}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {UI_TEXT.contact.heading[lang]}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {UI_TEXT.contact.subtitle[lang]}
              </p>

              {/* Email box with copy button */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400/60 dark:hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      {UI_TEXT.contact.copied[lang]}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      {UI_TEXT.contact.copyEmail[lang]}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-3 lg:col-span-5">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400/50 dark:border-white/10 dark:bg-surface-950/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {item.label}
                        </p>
                        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {item.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
