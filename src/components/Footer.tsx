import { PROFILE, UI_TEXT, type Lang } from '../data/portfolio';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {year}{' '}
          <span className="font-medium text-slate-700 dark:text-slate-200">
            {PROFILE.name}
          </span>
          . {UI_TEXT.footer.rights[lang]}
        </p>
        <p className="font-mono">{UI_TEXT.footer.builtWith[lang]}</p>
      </div>
    </footer>
  );
}
