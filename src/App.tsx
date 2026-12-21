import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Timeline } from './components/Timeline';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { Lang } from './data/portfolio';

export function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('theme') !== 'light';
  });

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'pt';
    return localStorage.getItem('lang') === 'en' ? 'en' : 'pt';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    localStorage.setItem('lang', lang);
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface-50 text-slate-900 transition-colors duration-300 dark:bg-surface-950 dark:text-slate-100">
        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))}
        />
        <main>
          <Hero lang={lang} />
          <About lang={lang} />
          <Timeline lang={lang} />
          <Skills lang={lang} />
          <Projects lang={lang} />
          <Contact lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}

export default App;
