import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Compass, Mic, Search, ShieldCheck, Trophy, Users, X } from 'lucide-react';
import { INITIATIVES, NavSection } from '../data/interactupData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: NavSection) => void;
}

interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  target: NavSection;
  icon: React.ReactNode;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<QuickAction[]>(() => {
    const base: QuickAction[] = [
      {
        id: 'go-speak',
        title: 'Launch 30-Second Speak Studio',
        subtitle: 'Practice impromptu speaking with real-time vocal diagnostics',
        tag: 'Tool',
        target: 'speak',
        icon: <Mic className="h-4 w-4 text-brand-violet dark:text-violet-400" />,
      },
      {
        id: 'go-match',
        title: 'Take the 3-Step Circle Matchmaker',
        subtitle: 'Find the right free weekly batch or builder circle for your goals',
        tag: 'Discovery',
        target: 'circles',
        icon: <Compass className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
      },
      {
        id: 'go-arena',
        title: 'Explore 3D Streak Arena & Verify Certificate ID',
        subtitle: 'Inspect block conquests, rankings, and validate IU-CERT credentials',
        tag: 'Verification',
        target: 'arena',
        icon: <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
      },
      {
        id: 'go-immersion',
        title: 'University Immersion & Campus Chapter Planner',
        subtitle: 'Estimate a 2–7 day New Delhi cohort or request a college chapter',
        tag: 'Campuses',
        target: 'leadership',
        icon: <ShieldCheck className="h-4 w-4 text-orange-600 dark:text-orange-400" />,
      },
      {
        id: 'go-committee',
        title: 'National Core Committee & Executive Guild',
        subtitle: 'Meet the 2026–2027 student leaders running InteractUp operations',
        tag: 'Governance',
        target: 'leadership',
        icon: <Users className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />,
      },
    ];

    const programActions: QuickAction[] = INITIATIVES.map((init) => ({
      id: `init-${init.id}`,
      title: init.name,
      subtitle: `${init.cost} · ${init.cadence} — ${init.shortTag}`,
      tag: 'Program',
      target: 'circles',
      icon: <Compass className="h-4 w-4 text-ink-500 dark:text-stone-400" />,
    }));

    return [...base, ...programActions];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 7);
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.tag.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink-950/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-stone-800 dark:bg-ink-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5 dark:border-stone-800">
          <Search className="h-4 w-4 text-ink-500 dark:text-stone-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, Speak Studio, certificates, campus chapters..."
            className="w-full bg-transparent text-sm text-ink-900 placeholder:text-ink-500 focus:outline-none dark:text-white dark:placeholder:text-stone-400"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-ink-500 hover:bg-stone-100 hover:text-ink-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-ink-500 dark:text-stone-400">
              No matching InteractUp program found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.target);
                  onClose();
                  setQuery('');
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-stone-100 dark:hover:bg-stone-800/80"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-paper-50 dark:border-stone-700 dark:bg-stone-800">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-900 dark:text-white">{item.title}</p>
                    <p className="line-clamp-1 text-xs text-ink-500 dark:text-stone-400">{item.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-500 dark:bg-stone-800 dark:text-stone-300">
                    {item.tag}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-ink-500 dark:text-stone-400" />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-stone-100 bg-paper-50 px-4 py-2 text-[11px] text-ink-500 dark:border-stone-800 dark:bg-ink-950 dark:text-stone-400">
          <span>Replaced 12 hidden sidebar links with instant discovery</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
