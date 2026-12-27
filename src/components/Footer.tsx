import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NavSection, OFFICIAL_LINKS } from '../data/interactupData';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-stone-200 bg-white transition-colors dark:border-stone-800 dark:bg-ink-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="./assets/images/logo.png"
                alt="InteractUp"
                className="h-9 w-9 rounded-lg border border-stone-200 bg-white object-contain p-0.5 dark:border-stone-700"
              />
              <div>
                <div className="font-display text-lg font-extrabold tracking-tight text-ink-900 dark:text-white">
                  INTERACT<span className="text-brand-violet dark:text-violet-400">UP</span>
                </div>
                <div className="text-xs font-medium text-ink-500 dark:text-stone-400">
                  Global Public Speaking, Debate &amp; Leadership Community
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-700 dark:text-stone-300">
              A 100% free, volunteer-powered youth ecosystem founded by Aditya Govil—uniting
              6,000+ students, founders, and professionals across 45+ campuses to build real voice
              and real capability.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <img
                src="./assets/images/sig_aditya.svg"
                alt="Aditya Govil Signature"
                className="h-9 w-auto opacity-80 dark:invert"
              />
              <span className="text-xs text-ink-500 dark:text-stone-400">Aditya Govil · Founder</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-900 dark:text-white">
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-700 dark:text-stone-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    Ecosystem Overview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('speak')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    30s Speak Studio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('circles')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    Circle Matchmaker
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('arena')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    Streak Arena 3D
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-900 dark:text-white">
                Institutions
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-700 dark:text-stone-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('leadership')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    University Immersion
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('leadership')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    National Core Committee
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('arena')}
                    className="hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    Verify Certificate ID
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-900 dark:text-white">
                Community Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-700 dark:text-stone-300">
                <li>
                  <a
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-emerald-700 dark:hover:text-emerald-400"
                  >
                    <span>Official WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-brand-violet dark:hover:text-violet-400"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-brand-coral dark:hover:text-rose-400"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.whatsappDirect}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-emerald-700 dark:hover:text-emerald-400"
                  >
                    <span>+91 83838 48516</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-stone-200 pt-6 text-xs text-ink-500 dark:border-stone-800 dark:text-stone-400 sm:flex-row">
          <p>InteractUp Nexus Reimagination · Built for real-world adoption &amp; Round 1 Submission.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/unnati9319-art/interactup-nexus"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand-violet hover:underline dark:text-violet-400"
            >
              <span>Open-Source Repository (GitHub)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span>·</span>
            <span>All WhatsApp hubs, Google Forms &amp; IU-CERT workflows preserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
