import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  Compass,
  GraduationCap,
  Mic,
  Play,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  AudienceRole,
  GALLERY_ITEMS,
  IMPACT_METRICS,
  NavSection,
  OFFICIAL_LINKS,
  ROLE_PATHWAYS,
  TESTIMONIALS,
} from '../data/interactupData';

interface HeroSectionProps {
  onNavigate: (section: NavSection) => void;
}

const ROLE_TABS: { id: AudienceRole; label: string; icon: React.ReactNode }[] = [
  { id: 'student', label: "I'm a Student", icon: <GraduationCap className="h-4 w-4" /> },
  { id: 'founder', label: 'Founder / Pro', icon: <Rocket className="h-4 w-4" /> },
  { id: 'college', label: 'College / Partner', icon: <Building2 className="h-4 w-4" /> },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [role, setRole] = useState<AudienceRole>('student');
  const pathway = ROLE_PATHWAYS[role];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. CRYSTAL-CLEAR ABOVE THE FOLD HERO */}
      <section className="editorial-grid-bg relative overflow-hidden border-b border-stone-200/80 pt-10 pb-16 dark:border-stone-800 sm:pt-14 sm:pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3.5 py-1 text-xs font-semibold text-brand-violet dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>6,000+ Members · 45+ Campuses · 100% Free Core Community</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
              Speak Fearlessly.{' '}
              <span className="font-serif font-medium italic text-brand-violet dark:text-violet-400">
                Build Real Projects.
              </span>{' '}
              Grow Together.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-700 dark:text-stone-300 sm:text-lg">
              InteractUp is India&apos;s free youth public speaking and leadership ecosystem.
              Conquer stage anxiety with 30-second impromptu drills, join small peer circles across
              every degree, and execute live startup and industry work.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('speak')}
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-ink-900/10 transition hover:-translate-y-0.5 hover:bg-brand-violet dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                <Mic className="h-4 w-4 text-emerald-400 dark:text-emerald-300" />
                <span>Try 30s Speak Studio</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('circles')}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 shadow-sm transition hover:border-ink-900 dark:border-stone-700 dark:bg-ink-900 dark:text-white dark:hover:border-stone-500"
              >
                <Compass className="h-4 w-4 text-brand-violet dark:text-violet-400" />
                <span>Find Your Weekly Circle</span>
              </button>
            </div>

            {/* Trust strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200/80 pt-5 text-xs font-medium text-ink-500 dark:border-stone-800 dark:text-stone-400">
              <span>Speakers &amp; mentors from:</span>
              <span className="font-semibold text-ink-900 dark:text-stone-200">Bain &amp; Company</span>
              <span className="font-semibold text-ink-900 dark:text-stone-200">Paytm</span>
              <span className="font-semibold text-ink-900 dark:text-stone-200">Volvo India</span>
              <span className="font-semibold text-ink-900 dark:text-stone-200">CA / CFA Leaders</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Proof Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="stage-grid-bg relative overflow-hidden rounded-3xl border border-stone-800 bg-ink-950 p-6 text-white shadow-2xl dark:border-stone-700/80">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                    What Happens In 48 Hours
                  </span>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-stone-200">
                  Zero Fees
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-violet-300">01 · INSTANT DIAGNOSTIC</span>
                    <span className="text-[11px] text-stone-400">30 sec</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Speak on a spontaneous prompt &amp; get pace + filler metrics
                  </p>
                  <div className="mt-3 flex h-7 items-end gap-1">
                    {[35, 65, 90, 50, 80, 45, 95, 60, 75, 40, 85, 55, 70, 45, 88, 52].map(
                      (h, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-full bg-gradient-to-t from-violet-500 to-emerald-400 opacity-85"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="font-mono text-[11px] text-emerald-300">
                    02 · SMALL-GROUP CIRCLES
                  </span>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Join a 4-person Fluency Batch or 6-person Mind Nutrients sprint
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="font-mono text-[11px] text-amber-300">
                    03 · ARENA &amp; REAL PROJECTS
                  </span>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Compete on weekends, mint Arena blocks &amp; verify IU-CERT badges
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('speak')}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-ink-900 transition hover:bg-emerald-300"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Start 30s Mic Check</span>
                </button>
                <a
                  href={OFFICIAL_LINKS.whatsappCommunity}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ROLE-BASED JOURNEY SWITCHER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-violet dark:text-violet-400">
              Tailored Pathways
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">
              One ecosystem. Pick your exact starting point.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose your role"
            className="inline-flex shrink-0 flex-wrap gap-1 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm dark:border-stone-800 dark:bg-ink-900 sm:flex-nowrap"
          >
            {ROLE_TABS.map((tab) => {
              const active = role === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRole(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-[13px] ${
                    active
                      ? 'bg-ink-900 text-white shadow-sm dark:bg-white dark:text-ink-950'
                      : 'text-ink-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={role}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-ink-900 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-brand-violet dark:bg-violet-500/15 dark:text-violet-300">
                {pathway.eyebrow}
              </span>
              <h3 className="mt-3 text-2xl font-bold leading-snug text-ink-900 dark:text-white">
                {pathway.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700 dark:text-stone-300">
                {pathway.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(pathway.primaryCta.target)}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  <span>{pathway.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={pathway.secondaryCta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-ink-700 transition hover:border-ink-900 hover:text-ink-900 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-500 dark:hover:text-white"
                >
                  <span>{pathway.secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {pathway.steps.map((step) => (
                <div
                  key={step.title}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-paper-50 p-4 transition hover:border-violet-300 hover:bg-white dark:border-stone-800 dark:bg-ink-950/60 dark:hover:border-violet-500/50 dark:hover:bg-stone-900"
                >
                  <div>
                    <h4 className="text-sm font-bold text-ink-900 dark:text-white">{step.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-ink-700 dark:text-stone-300">
                      {step.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(step.target)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-violet hover:underline dark:text-violet-400"
                  >
                    <span>{step.action}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. VERIFIED IMPACT METRICS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-ink-900"
            >
              <div className="font-display text-3xl font-extrabold text-ink-900 tabular-nums dark:text-white sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1 text-sm font-bold text-brand-violet dark:text-violet-400">
                {m.label}
              </div>
              <p className="mt-1 text-xs text-ink-500 dark:text-stone-400">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LIVE ANNOUNCEMENTS & ACTIVE COHORTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              Live Community Pulse
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-ink-900 dark:text-white sm:text-3xl">
              Open Cohorts &amp; Announcements
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('circles')}
            className="hidden items-center gap-1 text-sm font-semibold text-brand-violet hover:underline dark:text-violet-400 sm:inline-flex"
          >
            <span>Explore all 9 initiatives</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {ANNOUNCEMENTS.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
                item.highlight
                  ? 'border-violet-200 bg-gradient-to-br from-violet-50/80 to-white dark:border-violet-500/40 dark:from-violet-950/40 dark:to-ink-900'
                  : 'border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-brand-violet ring-1 ring-violet-200 dark:bg-violet-500/20 dark:text-violet-300 dark:ring-violet-500/30">
                    <Bell className="h-3 w-3" />
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-ink-500 dark:text-stone-400">
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-ink-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-stone-300">
                  {item.desc}
                </p>
              </div>

              <a
                href={item.ctaUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink-900 hover:text-brand-violet dark:text-stone-100 dark:hover:text-violet-400"
              >
                <span>{item.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 5. REAL SESSIONS GALLERY PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-violet dark:text-violet-400">
              Proof In Action
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-ink-900 dark:text-white sm:text-3xl">
              Inside Our Leader Talks, Battles &amp; City Mixers
            </h2>
          </div>
          <span className="text-xs font-medium text-ink-500 dark:text-stone-400">
            Real sessions archive from InteractUp cohorts
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.slice(0, 6).map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-stone-800 dark:bg-ink-900"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-800">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink-950/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {item.tag}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold text-ink-900 dark:text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-700 dark:text-stone-300">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. MEMBER TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 dark:border-stone-800 dark:bg-ink-900 sm:p-10">
          <div className="flex items-center gap-2 text-brand-violet dark:text-violet-400">
            <Users className="h-4 w-4" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest">
              Student Voices
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-ink-900 dark:text-white sm:text-3xl">
            Why members stay past their first week
          </h2>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-paper-50 p-5 dark:border-stone-800 dark:bg-ink-950/70"
              >
                <p className="font-serif text-base leading-relaxed text-ink-900 dark:text-stone-100">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-violet text-xs font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-ink-500 dark:text-stone-400">{t.role}</div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
