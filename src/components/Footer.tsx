import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NavSection, OFFICIAL_LINKS } from '../data/interactupData';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="./assets/images/logo.png"
                alt="InteractUp"
                className="h-9 w-9 rounded-lg border border-stone-200 object-contain p-0.5"
              />
              <div>
                <div className="font-display text-lg font-extrabold tracking-tight text-ink-900">
                  INTERACT<span className="text-brand-violet">UP</span>
                </div>
                <div className="text-xs font-medium text-ink-500">
                  Global Public Speaking, Debate &amp; Leadership Community
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-700">
              A 100% free, volunteer-powered youth ecosystem founded by Aditya Govil—uniting
              6,000+ students, founders, and professionals across 45+ campuses to build real voice
              and real capability.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <img
                src="./assets/images/sig_aditya.svg"
                alt="Aditya Govil Signature"
                className="h-9 w-auto opacity-80"
              />
              <span className="text-xs text-ink-500">Aditya Govil · Founder</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-900">
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-700">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-brand-violet"
                  >
                    Ecosystem Overview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('speak')}
                    className="hover:text-brand-violet"
                  >
                    30s Speak Studio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('circles')}
                    className="hover:text-brand-violet"
                  >
                    Circle Matchmaker
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('arena')}
                    className="hover:text-brand-violet"
                  >
                    Streak Arena 3D
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-900">
                Institutions
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-700">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('leadership')}
                    className="hover:text-brand-violet"
                  >
                    University Immersion
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('leadership')}
                    className="hover:text-brand-violet"
                  >
                    National Core Committee
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('arena')}
                    className="hover:text-brand-violet"
                  >
                    Verify Certificate ID
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-900">
                Community Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-700">
                <li>
                  <a
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-emerald-700"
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
                    className="inline-flex items-center gap-1 hover:text-brand-violet"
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
                    className="inline-flex items-center gap-1 hover:text-brand-coral"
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
                    className="inline-flex items-center gap-1 hover:text-emerald-700"
                  >
                    <span>+91 83838 48516</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-stone-200 pt-6 text-xs text-ink-500 sm:flex-row">
          <p>InteractUp Nexus Reimagination · Built for real-world adoption &amp; Round 1 Submission.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/unnati9319-art/interactup-nexus"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand-violet hover:underline"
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
