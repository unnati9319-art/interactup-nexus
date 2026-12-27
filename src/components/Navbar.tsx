import React, { useState } from 'react';
import { Menu, Mic, Moon, Search, Sun, X, ArrowUpRight } from 'lucide-react';
import { NavSection, OFFICIAL_LINKS } from '../data/interactupData';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string; badge?: string }[] = [
  { id: 'home', label: 'Overview' },
  { id: 'speak', label: 'Speak Studio', badge: 'Live' },
  { id: 'circles', label: 'Circles & Programs' },
  { id: 'arena', label: 'Streak Arena' },
  { id: 'leadership', label: 'Campuses & Team' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-paper-50/90 backdrop-blur-md transition-colors dark:border-stone-800 dark:bg-ink-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
        >
          <img
            src="./assets/images/logo.png"
            alt="InteractUp"
            className="h-9 w-9 rounded-lg border border-stone-200 bg-white object-contain p-0.5 shadow-sm transition-transform group-hover:scale-105 dark:border-stone-700"
          />
          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-ink-900 dark:text-white">
              INTERACT<span className="text-brand-violet dark:text-violet-400">UP</span>
            </span>
            <span className="hidden whitespace-nowrap rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30 xl:inline-block">
              Free NGO
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-ink-900 text-white shadow-sm dark:bg-white dark:text-ink-950'
                    : 'text-ink-700 hover:bg-stone-200/70 hover:text-ink-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white'
                }`}
              >
                {item.id === 'speak' && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-emerald-400 dark:bg-emerald-600' : 'bg-emerald-500 animate-pulse'
                    }`}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-300/80 bg-white text-ink-700 shadow-sm transition hover:border-stone-400 hover:text-ink-900 dark:border-stone-700 dark:bg-stone-900 dark:text-amber-300 dark:hover:border-stone-500"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-stone-300/80 bg-white px-3 py-1.5 text-xs font-medium text-ink-500 shadow-sm transition hover:border-stone-400 hover:text-ink-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-500 dark:hover:text-white"
            title="Quick search (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Explore</span>
            <kbd className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-ink-500 dark:bg-stone-800 dark:text-stone-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('speak')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-violet px-4 py-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
          >
            <Mic className="h-3.5 w-3.5" />
            <span>Try 30s Booth</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-lg border border-stone-200 bg-white p-2 text-ink-700 dark:border-stone-700 dark:bg-stone-900 dark:text-amber-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search ecosystem"
            className="rounded-lg border border-stone-200 bg-white p-2 text-ink-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-stone-200 bg-white p-2 text-ink-900 dark:border-stone-700 dark:bg-stone-900 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 shadow-lg dark:border-stone-800 dark:bg-ink-900 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-semibold ${
                    isActive
                      ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-950'
                      : 'text-ink-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <a
              href={OFFICIAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
            >
              <span>Join Official WhatsApp Hub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
