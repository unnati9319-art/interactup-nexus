import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { SpeakStudio } from './components/SpeakStudio';
import { CirclesHub } from './components/CirclesHub';
import { LeadershipPortal } from './components/LeadershipPortal';
import { Footer } from './components/Footer';
import { NavSection } from './data/interactupData';

const StreakArena3D = lazy(() =>
  import('./components/StreakArena3D').then((m) => ({ default: m.StreakArena3D }))
);

const HASH_TO_SECTION: Record<string, NavSection> = {
  '#overview': 'home',
  '#home': 'home',
  '#speak-studio': 'speak',
  '#speak': 'speak',
  '#booth': 'speak',
  '#circles': 'circles',
  '#programs': 'circles',
  '#arena': 'arena',
  '#streak-arena': 'arena',
  '#streak': 'arena',
  '#leadership': 'leadership',
  '#immersion': 'leadership',
  '#committee': 'leadership',
};

const SECTION_TO_HASH: Record<NavSection, string> = {
  home: '#overview',
  speak: '#speak-studio',
  circles: '#circles',
  arena: '#streak-arena',
  leadership: '#leadership',
};

function getInitialSection(): NavSection {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.toLowerCase();
  return HASH_TO_SECTION[h] || 'home';
}

export function App() {
  const [section, setSection] = useState<NavSection>(getInitialSection);
  const [searchOpen, setSearchOpen] = useState(false);

  const navigateTo = (next: NavSection) => {
    setSection(next);
    const targetHash = SECTION_TO_HASH[next];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.toLowerCase();
      if (HASH_TO_SECTION[h]) {
        setSection(HASH_TO_SECTION[h]);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-paper-50 text-ink-900">
      <Navbar
        activeSection={section}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {section === 'home' && <HeroSection onNavigate={navigateTo} />}
        {section === 'speak' && <SpeakStudio onNavigate={navigateTo} />}
        {section === 'circles' && <CirclesHub />}
        {section === 'arena' && (
          <Suspense
            fallback={
              <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-ink-500">
                Loading 3D Streak Arena...
              </div>
            }
          >
            <StreakArena3D />
          </Suspense>
        )}
        {section === 'leadership' && <LeadershipPortal />}
      </main>

      <Footer onNavigate={navigateTo} />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
}

export default App;
