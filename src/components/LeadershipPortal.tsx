import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  GraduationCap,
  Shield,
  Users,
} from 'lucide-react';
import { COMMITTEE_MEMBERS, OFFICIAL_LINKS } from '../data/interactupData';

export const LeadershipPortal: React.FC = () => {
  const [days, setDays] = useState(4);
  const [students, setStudents] = useState(40);
  const [collegeName, setCollegeName] = useState('');

  const estimatedBudget = useMemo(() => days * students * 3000, [days, students]);

  const proposalLink = useMemo(() => {
    const inst = collegeName.trim() || 'our institution';
    const msg = `Hi InteractUp Team! We are inquiring about a ${days}-day University Immersion Program (New Delhi Edition) for ~${students} students from ${inst}. Estimated budget: ₹${estimatedBudget.toLocaleString('en-IN')}. Please share the detailed deck!`;
    return `${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(msg)}`;
  }, [collegeName, days, students, estimatedBudget]);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      {/* 1. UNIVERSITY IMMERSION & CAMPUS PARTNERSHIPS */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-ink-900">
        <div className="grid lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-500/30">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>University Immersion Program · New Delhi Edition</span>
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">
              Where academic theory meets real-world execution.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 dark:text-stone-300 sm:text-base">
              InteractUp partners with Deans, IQAC cells, and Placement teams to host 2–7 day
              experiential immersion bootcamps in New Delhi—combining live market sprints,
              AdMack &amp; Business Pitch battles, behavioural debriefs, and cultural exposure.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                {
                  step: '01 · Applied Simulation',
                  desc: 'Students navigate ambiguous market briefs & resource sprints.',
                },
                {
                  step: '02 · Facilitated Debrief',
                  desc: 'External trainers dissect decision biases & team dynamics.',
                },
                {
                  step: '03 · 360° Observation',
                  desc: 'Individual tracking across composure, leadership & clarity.',
                },
                {
                  step: '04 · Faculty Insights Report',
                  desc: 'Partner institutions receive a qualitative cohort assessment.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-stone-200 bg-paper-50 p-4 dark:border-stone-800 dark:bg-ink-950/60"
                >
                  <div className="font-mono text-xs font-bold text-orange-700 dark:text-orange-400">
                    {item.step}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-700 dark:text-stone-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Cohort Investment Estimator */}
          <div className="border-t border-stone-200 bg-paper-50 p-6 dark:border-stone-800 dark:bg-ink-950/60 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="flex items-center gap-2 text-ink-900 dark:text-white">
              <Building2 className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              <h2 className="font-display text-xl font-bold">Cohort Investment Estimator</h2>
            </div>
            <p className="mt-1 text-xs text-ink-500 dark:text-stone-400">
              Starting from ₹3,000 / student / day · Minimum 20 students
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <label className="flex justify-between text-xs font-semibold text-ink-900 dark:text-stone-200">
                  <span>Institution / College Name (Optional)</span>
                </label>
                <input
                  type="text"
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  placeholder="e.g. Delhi University / Christ / NMIMS"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs text-ink-900 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-ink-900 dark:text-white"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-ink-900 dark:text-stone-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                    Program Duration
                  </span>
                  <span className="font-mono text-orange-700 dark:text-orange-400">{days} Days</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={7}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="mt-2 w-full accent-orange-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-ink-900 dark:text-stone-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                    Cohort Size
                  </span>
                  <span className="font-mono text-orange-700 dark:text-orange-400">
                    {students} Students
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={120}
                  step={5}
                  value={students}
                  onChange={(e) => setStudents(Number(e.target.value))}
                  className="mt-2 w-full accent-orange-600"
                />
              </div>

              <div className="rounded-2xl border border-orange-200 bg-white p-4 dark:border-orange-500/30 dark:bg-ink-900">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-stone-400">
                  Estimated Cohort Program Budget
                </div>
                <div className="mt-1 font-display text-3xl font-extrabold text-ink-900 tabular-nums dark:text-white">
                  ₹{estimatedBudget.toLocaleString('en-IN')}
                </div>
                <p className="mt-1 text-[11px] text-ink-500 dark:text-stone-400">
                  Includes workshops, AdMack &amp; Pitch arenas, InteractUp Credits tracking &amp;
                  faculty report.
                </p>
              </div>

              <a
                href={proposalLink}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-xs font-bold text-white transition hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500"
              >
                <span>Request Institutional Proposal on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NATIONAL CORE COMMITTEE (2026 - 2027) */}
      <section>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-brand-violet ring-1 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-500/30">
              <Shield className="h-3.5 w-3.5" />
              <span>Leadership &amp; Governance · Tenure 2026–2027</span>
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink-900 dark:text-white">
              National Core Committee
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-700 dark:text-stone-300">
            Student leaders &amp; executive volunteers running chapters, showcases, and daily
            operations across India.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {COMMITTEE_MEMBERS.map((m) => (
            <div
              key={m.id}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-violet-300 hover:shadow-md dark:border-stone-800 dark:bg-ink-900 dark:hover:border-violet-500/50"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-2xl border border-stone-200 bg-paper-50 object-cover dark:border-stone-700 dark:bg-stone-800"
                />
                <div>
                  <span className="inline-block rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-bold text-brand-violet dark:bg-violet-500/20 dark:text-violet-300">
                    {m.role}
                  </span>
                  <h3 className="mt-1 font-display text-base font-extrabold text-ink-900 dark:text-white">
                    {m.name}
                  </h3>
                  <div className="font-mono text-[10px] text-ink-500 dark:text-stone-400">
                    {m.tenure}
                  </div>
                </div>
              </div>
              <p className="mt-3 border-t border-stone-100 pt-2.5 text-xs leading-relaxed text-ink-700 dark:border-stone-800 dark:text-stone-300">
                {m.trait}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. VOLUNTEER CHARTER & LAUNCH A CAMPUS CHAPTER */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-ink-900 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2 text-brand-violet dark:text-violet-400">
            <Award className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-ink-900 dark:text-white">
              Core Committee Volunteer Privileges
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-ink-700 dark:text-stone-300">
            Verified credentials and executive recognition earned through measurable tenure impact.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                title: 'Official Executive Offer Letter',
                desc: 'Authenticated appointment letter on InteractUp stationery certifying role & tenure.',
              },
              {
                title: 'Tenure Completion Certificate',
                desc: 'Formal accreditation with a unique verifiable IU-CERT ID for HR & universities.',
              },
              {
                title: 'Founder & Board LOR',
                desc: 'Merit-based Letter of Recommendation for admissions, fellowships & career leaps.',
              },
              {
                title: 'Executive Alumni Guild',
                desc: 'Lifetime network access to senior corporate mentors, founders & alumni mixers.',
              },
            ].map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-stone-200 bg-paper-50 p-4 dark:border-stone-800 dark:bg-ink-950/60"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-ink-900 dark:text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{b.title}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-700 dark:text-stone-300">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-stone-800 bg-ink-950 p-6 text-white shadow-xl dark:border-stone-700 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-emerald-400">
              <FileText className="h-5 w-5" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                45+ Active Campuses
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold">
              Launch an InteractUp Chapter on Your Campus
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
              Bring weekly JAM &amp; Turncoat debates, Mrs. Shukla&apos;s fluency cohorts, and live
              corporate projects to your university—with full mentorship from our National Core
              Committee.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={OFFICIAL_LINKS.blueprintForm}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-ink-900 transition hover:bg-emerald-300"
            >
              <span>Apply to Co-Lead / Launch a Chapter</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                'Hi InteractUp! I want to discuss launching a Campus Chapter or volunteering with the National Core Committee.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-xs font-semibold text-stone-200 transition hover:bg-white/10"
            >
              <span>Message Onboarding Desk on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
