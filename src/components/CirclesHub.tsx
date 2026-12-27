import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Filter,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { GALLERY_ITEMS, INITIATIVES, Initiative } from '../data/interactupData';

const STEP_1_PROFILES = [
  { id: 'student', label: 'Undergraduate Student (Any Stream)', hint: 'Engg, Medical, Law, Arts, Commerce' },
  { id: 'mba-ca', label: 'Postgrad / Professional Degree', hint: 'MBA, CA, CFA, Masters' },
  { id: 'founder', label: 'Early-Stage Founder or Builder', hint: 'MVP, pitching & co-founders' },
  { id: 'professional', label: 'Working Professional', hint: 'Networking, career moves & mentorship' },
];

const STEP_2_PRIORITIES = [
  { id: 'speaking', label: 'Overcome Stage Fear & Impromptu Fluency', hint: 'JAM, Debates & 4-person coaching' },
  { id: 'friendship', label: 'Authentic Peer Circle & Mental Wellbeing', hint: 'Supportive friends without campus ego' },
  { id: 'startups', label: 'Build Startups, MVPs & Live Industry Work', hint: 'Startup Launchpad & Field Projects' },
  { id: 'career', label: 'Hard Skills (AI / Valuation) & LinkedIn Brand', hint: 'Mind Nutrients & Profile Audits' },
];

const STEP_3_CADENCE = [
  { id: 'weekend', label: 'Weekends Only (1–2 hrs)', hint: 'Live showcases & mixers' },
  { id: 'weekly', label: 'Weekly Active Cohort (2–4 hrs)', hint: 'Small batches & accountability' },
  { id: 'project', label: 'Project & Execution Sprint', hint: 'Field audits & builder teams' },
];

export const CirclesHub: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [profile, setProfile] = useState<string>('');
  const [priority, setPriority] = useState<string>('');
  const [cadence, setCadence] = useState<string>('');

  const [categoryFilter, setCategoryFilter] = useState<'all' | Initiative['category']>('all');
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'talks' | 'battles' | 'workshops'>('all');

  const matchedInitiatives = useMemo(() => {
    const ids = new Set<string>();
    if (priority === 'speaking') {
      ids.add('fluency-sessions');
      ids.add('weekend-sessions');
      ids.add('theatre-group');
    } else if (priority === 'friendship') {
      ids.add('connect-circle');
      ids.add('interactup-social');
      ids.add('theatre-group');
    } else if (priority === 'startups') {
      ids.add('startup-group');
      ids.add('blueprint-syndicate');
    } else if (priority === 'career') {
      ids.add('mind-nutrients');
      ids.add('linkedin-branding');
      ids.add('blueprint-syndicate');
    }

    if (profile === 'founder') ids.add('startup-group');
    if (profile === 'student' && ids.size < 3) ids.add('connect-circle');
    if (cadence === 'weekend') ids.add('weekend-sessions');

    const picked = INITIATIVES.filter((i) => ids.has(i.id));
    return picked.length > 0 ? picked.slice(0, 3) : INITIATIVES.slice(0, 3);
  }, [profile, priority, cadence]);

  const filteredInitiatives = useMemo(() => {
    if (categoryFilter === 'all') return INITIATIVES;
    return INITIATIVES.filter((item) => item.category === categoryFilter);
  }, [categoryFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  const resetQuiz = () => {
    setProfile('');
    setPriority('');
    setCadence('');
    setStep(1);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      {/* 1. SMART CIRCLE MATCHMAKER */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-ink-900">
        <div className="grid lg:grid-cols-12">
          <div className="border-b border-stone-200 bg-gradient-to-br from-violet-50 via-white to-emerald-50/50 p-6 dark:border-stone-800 dark:from-violet-950/50 dark:via-ink-900 dark:to-emerald-950/30 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-violet ring-1 ring-violet-200 dark:bg-violet-500/20 dark:text-violet-300 dark:ring-violet-500/30">
              <Compass className="h-3.5 w-3.5" />
              <span>30-Second Circle Matchmaker</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900 dark:text-white">
              Find the right circle without guessing.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 dark:text-stone-300">
              Instead of reading through 12 separate tabs, answer 3 quick questions and we&apos;ll
              recommend your exact free InteractUp cohorts and registration links.
            </p>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="flex justify-between font-mono text-[11px] font-semibold text-ink-500 dark:text-stone-400">
                <span>{step === 4 ? 'MATCH COMPLETE' : `STEP ${step} OF 3`}</span>
                <span>{step === 4 ? '100%' : `${Math.round(((step - 1) / 3) * 100)}%`}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                <div
                  className="h-full rounded-full bg-brand-violet transition-all duration-300 dark:bg-violet-500"
                  style={{ width: step === 4 ? '100%' : `${((step - 1) / 3) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7">
            {step === 1 && (
              <div>
                <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                  1. What describes you right now?
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {STEP_1_PROFILES.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setProfile(opt.id);
                        setStep(2);
                      }}
                      className="flex flex-col rounded-2xl border border-stone-200 bg-paper-50 p-4 text-left transition hover:border-brand-violet hover:bg-violet-50/40 dark:border-stone-800 dark:bg-ink-950/60 dark:hover:border-violet-500 dark:hover:bg-violet-950/30"
                    >
                      <span className="text-sm font-bold text-ink-900 dark:text-white">
                        {opt.label}
                      </span>
                      <span className="mt-1 text-xs text-ink-500 dark:text-stone-400">
                        {opt.hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                    2. What is your #1 goal for the next 30 days?
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-semibold text-ink-500 hover:text-ink-900 dark:text-stone-400 dark:hover:text-white"
                  >
                    ← Back
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {STEP_2_PRIORITIES.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setPriority(opt.id);
                        setStep(3);
                      }}
                      className="flex flex-col rounded-2xl border border-stone-200 bg-paper-50 p-4 text-left transition hover:border-brand-violet hover:bg-violet-50/40 dark:border-stone-800 dark:bg-ink-950/60 dark:hover:border-violet-500 dark:hover:bg-violet-950/30"
                    >
                      <span className="text-sm font-bold text-ink-900 dark:text-white">
                        {opt.label}
                      </span>
                      <span className="mt-1 text-xs text-ink-500 dark:text-stone-400">
                        {opt.hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                    3. How much weekly time can you commit?
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-semibold text-ink-500 hover:text-ink-900 dark:text-stone-400 dark:hover:text-white"
                  >
                    ← Back
                  </button>
                </div>
                <div className="mt-4 grid gap-3">
                  {STEP_3_CADENCE.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setCadence(opt.id);
                        setStep(4);
                      }}
                      className="flex items-center justify-between rounded-2xl border border-stone-200 bg-paper-50 p-4 text-left transition hover:border-brand-violet hover:bg-violet-50/40 dark:border-stone-800 dark:bg-ink-950/60 dark:hover:border-violet-500 dark:hover:bg-violet-950/30"
                    >
                      <div>
                        <div className="text-sm font-bold text-ink-900 dark:text-white">
                          {opt.label}
                        </div>
                        <div className="mt-0.5 text-xs text-ink-500 dark:text-stone-400">
                          {opt.hint}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-brand-violet dark:text-violet-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                    <Sparkles className="h-4 w-4" />
                    <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                      Your Recommended InteractUp Circles
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-1 rounded-full border border-stone-200 px-3 py-1 text-xs font-semibold text-ink-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Retake</span>
                  </button>
                </div>

                <div className="mt-4 grid gap-3.5">
                  {matchedInitiatives.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-violet-200 bg-violet-50/40 p-4 dark:border-violet-500/30 dark:bg-violet-950/30 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-ink-900 dark:text-white">
                            {item.name}
                          </span>
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                            {item.cost}
                          </span>
                          <span className="text-[11px] font-medium text-ink-500 dark:text-stone-400">
                            · {item.cadence}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-ink-700 dark:text-stone-300">{item.desc}</p>
                      </div>
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-violet dark:bg-white dark:text-ink-950 dark:hover:bg-violet-400"
                      >
                        <span>{item.applyLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. ALL 9 INITIATIVES DIRECTORY */}
      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-violet dark:text-violet-400">
              Unified Ecosystem Directory
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-ink-900 dark:text-white">
              All 9 InteractUp Circles &amp; Programs
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 dark:border-stone-800 dark:bg-ink-900">
            <Filter className="ml-2 h-3.5 w-3.5 text-ink-500 dark:text-stone-400" />
            {(
              [
                { id: 'all', label: 'All (9)' },
                { id: 'speaking', label: 'Speaking & Stage' },
                { id: 'circles', label: 'Peer Circles' },
                { id: 'builders', label: 'Builders & Startups' },
                { id: 'impact', label: 'Social & Global' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === tab.id
                    ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-950'
                    : 'text-ink-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredInitiatives.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md dark:border-stone-800 dark:bg-ink-900 dark:hover:border-violet-500/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      item.isFree
                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30'
                        : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30'
                    }`}
                  >
                    {item.cost}
                  </span>
                  <span className="font-mono text-[11px] text-ink-500 dark:text-stone-400">
                    {item.cadence}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-extrabold text-ink-900 dark:text-white">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-brand-violet dark:text-violet-400">
                  {item.shortTag}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700 dark:text-stone-300">
                  {item.desc}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-stone-100 pt-3 dark:border-stone-800">
                  {item.outcomes.map((o) => (
                    <li
                      key={o}
                      className="flex items-center gap-2 text-xs text-ink-700 dark:text-stone-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={item.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-paper-50 px-4 py-2.5 text-xs font-bold text-ink-900 transition hover:border-ink-900 hover:bg-ink-900 hover:text-white dark:border-stone-700 dark:bg-ink-950 dark:text-stone-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-ink-950"
              >
                <span>{item.applyLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 3. FULL LIVE GALLERY ARCHIVE */}
      <section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              Community Archive
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-ink-900 dark:text-white sm:text-3xl">
              Live Experience Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All Moments' },
                { id: 'talks', label: 'Leader Talks' },
                { id: 'battles', label: 'Debates & Battles' },
                { id: 'workshops', label: 'Workshops & Mixers' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setGalleryFilter(f.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  galleryFilter === f.id
                    ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-950'
                    : 'border border-stone-200 bg-white text-ink-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-ink-900 dark:text-stone-300 dark:hover:bg-stone-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((g) => (
            <div
              key={g.id}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-ink-900"
            >
              <div className="relative aspect-[16/10] bg-stone-100 dark:bg-stone-800">
                <img src={g.image} alt={g.title} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-ink-950/80 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  {g.tag}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-ink-900 dark:text-white">{g.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-700 dark:text-stone-300">
                  {g.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
