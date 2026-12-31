import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Calendar,
  ChevronDown,
  Globe,
  Menu,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

interface HeaderProps {
  onOpenSearch: () => void;
}

interface MegaMenuItem {
  label: string;
  href: string;
  description: string;
}

interface NavGroup {
  id: string;
  label: string;
  href?: string;
  summary?: string;
  items?: MegaMenuItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'conference',
    label: 'Conference',
    summary:
      'NEXUS-AI 2027 — Organised under VIDYASTRA 2027, the TechFest of VCET.',
    items: [
      {
        label: 'About NEXUS-AI 2027',
        href: '/#about',
        description: 'Scope, vision, and interdisciplinary mission',
      },
      {
        label: 'Notices & Announcements',
        href: '/#notices',
        description: 'Latest updates, circulars, and deadlines',
      },
      {
        label: 'Publication Details',
        href: '/#publication',
        description: 'Scopus-indexed proceedings consideration',
      },
    ],
  },
  {
    id: 'cfp',
    label: 'Call for Papers',
    summary: 'Nine interdisciplinary engineering, science, and management tracks.',
    items: [
      {
        label: 'All 9 Conference Tracks',
        href: '/#tracks',
        description: 'Browse tracks by department and research domain',
      },
      {
        label: 'Important Dates (Tentative)',
        href: '/#dates',
        description: 'Submission, acceptance, camera-ready & event dates',
      },
      {
        label: 'Submit Paper / Query',
        href: '/#register',
        description: 'Contact the editorial & program desk',
      },
    ],
  },
  {
    id: 'committee',
    label: 'Committee',
    summary: 'Vidyavardhini Trust leadership & VCET institutional chairs.',
    items: [
      {
        label: 'Chief Patron & Patrons',
        href: '/#committee',
        description: 'Vidyavardhini Trust office bearers',
      },
      {
        label: 'General Chair',
        href: '/#committee',
        description: 'Dr. Rakesh Himte — Principal, VCET',
      },
    ],
  },
  {
    id: 'registration',
    label: 'Registration',
    summary: 'Hybrid (Online and Offline) delegate categories and fee structure.',
    items: [
      {
        label: 'Registration Fees',
        href: '/#register',
        description: 'Faculty/Researchers, Students & Industry Delegates',
      },
      {
        label: 'Venue & Hybrid Mode',
        href: '/#venue',
        description: 'VCET Campus, K.T. Marg, Vasai Road (W)',
      },
    ],
  },
];

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [crestError, setCrestError] = useState(false);
  const [nexusError, setNexusError] = useState(false);
  const [vidyastraError, setVidyastraError] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Slate-Blue Utility Strip */}
      <div className="bg-[#1e3a5f] text-slate-100 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#fef8e7]">
              <Calendar className="w-3.5 h-3.5 text-[#e5a916]" />
              {CONFERENCE_META.date}
            </span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#e5a916]" />
              Mode: {CONFERENCE_META.mode}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-200">
              Organised Under: <strong className="text-white">VIDYASTRA 2027</strong>
            </span>
            <Link
              to={location.pathname === '/admin' ? '/' : '/admin'}
              className="inline-flex items-center gap-1 font-semibold text-[#e5a916] hover:text-amber-300 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {location.pathname === '/admin' ? 'Conference Home' : 'Admin Portal'}
            </Link>
          </div>
        </div>
      </div>

      {/* Institutional VCET Banner */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          {/* Left: Vidyavardhini Crest */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            {!crestError ? (
              <img
                src={CONFERENCE_META.institution.crestPath}
                alt="Vidyavardhini VCET Crest"
                onError={() => setCrestError(true)}
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
              />
            ) : (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0b2545] border-2 border-[#e5a916] flex items-center justify-center text-white font-extrabold text-sm">
                VCET
              </div>
            )}
          </Link>

          {/* Center: English + Marathi Lockup */}
          <div className="text-center flex-1 min-w-0 px-2">
            <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#1e3a5f] truncate">
              {CONFERENCE_META.institution.marathiName}
            </p>
            <h1 className="text-xs sm:text-base md:text-lg font-extrabold tracking-tight text-[#0b2545] leading-snug">
              {CONFERENCE_META.institution.englishName}
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-600 font-medium mt-0.5">
              {CONFERENCE_META.institution.affiliation}
            </p>
            <div className="mt-1 inline-flex items-center gap-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0b2545] text-[#e5a916] text-[10px] sm:text-[11px] font-bold tracking-wider uppercase">
                {CONFERENCE_META.institution.accreditation}
              </span>
            </div>
          </div>

          {/* Right: Conference & Partner Mark Slots */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#f8fafc]">
              {!nexusError ? (
                <img
                  src={CONFERENCE_META.institution.nexusMarkPath}
                  alt="NEXUS-AI 2027 Mark"
                  onError={() => setNexusError(true)}
                  className="w-9 h-9 object-contain"
                />
              ) : (
                <div className="w-9 h-9 rounded bg-[#0b2545] text-[#e5a916] flex items-center justify-center text-[10px] font-bold">
                  AI
                </div>
              )}
              <div className="leading-tight">
                <span className="block text-[11px] font-extrabold text-[#0b2545]">
                  NEXUS-AI 2027
                </span>
                <span className="block text-[10px] text-slate-500">
                  Intl. Conference
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#f8fafc]">
              {!vidyastraError ? (
                <img
                  src={CONFERENCE_META.institution.vidyastraMarkPath}
                  alt="VIDYASTRA 2027 Mark"
                  onError={() => setVidyastraError(true)}
                  className="w-9 h-9 object-contain"
                />
              ) : (
                <div className="w-9 h-9 rounded bg-[#0d2b4d] text-white flex items-center justify-center text-[10px] font-bold">
                  V27
                </div>
              )}
              <div className="leading-tight">
                <span className="block text-[11px] font-extrabold text-[#0b2545]">
                  VIDYASTRA 2027
                </span>
                <span className="block text-[10px] text-slate-500">
                  VCET TechFest
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Navy Mega-Dropdown Navigation Bar */}
      <nav
        aria-label="Primary Conference Navigation"
        className="bg-[#0b2545] text-white relative"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-12">
          {/* Desktop Mega Menu Triggers */}
          <div className="hidden md:flex items-center gap-1 h-full">
            <Link
              to="/"
              className="px-3.5 h-full inline-flex items-center text-sm font-semibold text-white hover:bg-[#0d2b4d] hover:text-[#e5a916] transition-colors"
            >
              Home
            </Link>

            {NAV_GROUPS.map((group) => {
              const isOpen = openMenu === group.id;
              return (
                <div
                  key={group.id}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setOpenMenu(group.id)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onFocus={() => setOpenMenu(group.id)}
                    onClick={() => setOpenMenu(isOpen ? null : group.id)}
                    className={`px-3.5 h-full inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                      isOpen
                        ? 'bg-[#0d2b4d] text-[#e5a916]'
                        : 'text-slate-100 hover:bg-[#0d2b4d] hover:text-[#e5a916]'
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Mega Dropdown Panel */}
                  {isOpen && group.items && (
                    <div
                      onMouseLeave={() => setOpenMenu(null)}
                      className="absolute left-0 top-full w-[420px] bg-white text-slate-800 rounded-b-lg shadow-xl border border-slate-200 border-t-2 border-t-[#e5a916] p-4 z-50"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] mb-2">
                        {group.label}
                      </p>
                      {group.summary && (
                        <p className="text-xs text-slate-500 mb-3 pb-2 border-b border-slate-100">
                          {group.summary}
                        </p>
                      )}
                      <div className="space-y-1.5">
                        {group.items.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="block p-2.5 rounded-md hover:bg-[#f8fafc] border border-transparent hover:border-slate-200 transition-colors group"
                          >
                            <div className="text-sm font-bold text-[#0b2545] group-hover:text-[#1e3a5f]">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {item.description}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="/#venue"
              className="px-3.5 h-full inline-flex items-center text-sm font-semibold text-slate-100 hover:bg-[#0d2b4d] hover:text-[#e5a916] transition-colors"
            >
              Venue
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden inline-flex items-center gap-2 text-sm font-semibold text-white py-2"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span>Menu</span>
          </button>

          {/* Right: Live Search & CTA */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0d2b4d] hover:bg-[#1e3a5f] border border-white/15 text-xs sm:text-sm text-slate-100 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#e5a916]" />
              <span className="hidden sm:inline">Search tracks, dates, fees...</span>
              <span className="sm:hidden">Search</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-[#0b2545] border border-white/20 rounded text-slate-300">
                Ctrl K
              </kbd>
            </button>

            <a
              href="/#register"
              className="px-3.5 py-1.5 rounded-md bg-[#e5a916] hover:bg-[#cf950b] text-[#0b2545] font-bold text-xs sm:text-sm transition-colors shadow-sm"
            >
              Register Now
            </a>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#0d2b4d] border-t border-white/10 px-4 py-3 space-y-3">
            {NAV_GROUPS.map((group) => (
              <div key={group.id} className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#e5a916]">
                  {group.label}
                </div>
                <div className="pl-2 space-y-1 border-l border-white/15">
                  {group.items?.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-sm text-slate-100 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
