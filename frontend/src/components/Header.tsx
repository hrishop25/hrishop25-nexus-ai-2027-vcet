import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';
import { usePortal } from '../context/PortalContext';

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
  items?: MegaMenuItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'about',
    label: 'About NEXUS-AI',
    href: '/#about',
    items: [
      {
        label: 'Conference Overview',
        href: '/#about',
        description: 'Organised under VIDYASTRA 2027, the TechFest of VCET',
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
    href: '/#tracks',
    items: [
      {
        label: 'All 9 Conference Tracks',
        href: '/#tracks',
        description: 'Explore departments & research domains',
      },
      {
        label: 'Submit Paper / Query',
        href: '/#query-desk',
        description: 'Contact the organizing & editorial desk',
      },
    ],
  },
  { id: 'tracks', label: 'Conference Tracks', href: '/#tracks' },
  { id: 'committee', label: 'Committee', href: '/#committee' },
  { id: 'registration', label: 'Registration', href: '/#register' },
  { id: 'dates', label: 'Important Dates', href: '/#dates' },
  { id: 'venue', label: 'Venue & Travel', href: '/#venue' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [crestError, setCrestError] = useState(false);
  const { announcements } = usePortal();
  const location = useLocation();

  const latestNotice = announcements[0];

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Institutional Banner matching VCET diagonal slate-blue light header */}
      <div
        className="border-b border-[#b0c4db] relative overflow-hidden"
        style={{
          background:
            'linear-gradient(108deg, #aec4dc 0%, #c6d8ec 22%, #dde8f4 38%, #eaf1f8 50%, #dde8f4 62%, #c6d8ec 78%, #aec4dc 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(125deg, transparent 0%, transparent 18%, rgba(255,255,255,0.7) 18.4%, transparent 19%, transparent 81%, rgba(255,255,255,0.7) 81.4%, transparent 82%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
          {/* Left: Vidyavardhini Circular Crest */}
          <Link to="/" className="shrink-0 flex items-center">
            {!crestError ? (
              <img
                src={CONFERENCE_META.institution.crestPath}
                alt="Vidyavardhini VCET Crest"
                onError={() => setCrestError(true)}
                className="w-14 h-14 sm:w-20 sm:h-20 object-contain mix-blend-multiply brightness-[1.32] contrast-[1.35] saturate-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-white border-2 border-[#0b2545] flex items-center justify-center text-[#0b2545] font-extrabold text-sm">
                VCET
              </div>
            )}
          </Link>

          {/* Center: Exact VCET Lockup + Conference Title */}
          <div className="text-center flex-1 min-w-0 px-2">
            <h1 className="text-xs sm:text-sm md:text-base font-extrabold tracking-tight text-[#0b2545] leading-tight">
              {CONFERENCE_META.institution.englishName}
            </h1>
            <p className="font-devanagari text-[11px] sm:text-xs font-semibold text-[#1e3a5f] mt-0.5 leading-tight">
              विद्यावर्धिनीचे अभियांत्रिकी आणि तंत्रज्ञान महाविद्यालय, वसई रोड
            </p>
            <p className="text-[10px] sm:text-[11px] text-slate-700 font-medium mt-0.5 leading-tight">
              {CONFERENCE_META.institution.affiliation}{' '}
              <span className="font-extrabold text-[#0b2545]">
                • {CONFERENCE_META.institution.accreditation}
              </span>
            </p>
            <p className="text-[11px] sm:text-xs md:text-sm font-extrabold text-[#0b2545] uppercase tracking-tight leading-snug mt-1">
              {CONFERENCE_META.fullTitle}{' '}
              <span className="inline-block px-2 py-0.5 ml-1 rounded bg-[#0b2545] text-[#fbbf24] font-extrabold tracking-wide align-middle text-[11px]">
                {CONFERENCE_META.shortName}
              </span>
            </p>
          </div>

          {/* Right: Compact Clickable Transparent VIDYASTRA 2027 Button with VCET Crest */}
          <a
            href="/#about"
            title="Explore VIDYASTRA 2027 — TechFest of VCET"
            className="vcet-transition hidden md:inline-flex items-center gap-2.5 shrink-0 px-3 py-1.5 rounded-xl bg-transparent hover:bg-[#0b2545]/10 border border-[#0b2545]/25 hover:border-[#0b2545]/60 hover:-translate-y-0.5 group"
          >
            <img
              src={CONFERENCE_META.institution.crestPath}
              alt="VCET Crest — VIDYASTRA 2027"
              className="w-10 h-10 object-contain mix-blend-multiply brightness-[1.32] contrast-[1.35] saturate-0"
            />
            <div className="text-left leading-tight border-l-2 border-[#e5a916] pl-2.5">
              <div className="text-sm sm:text-base font-extrabold text-[#0b2545] tracking-tight group-hover:text-[#1e3a5f] vcet-transition">
                VIDYASTRA
              </div>
              <div className="text-[11px] font-bold text-[#1e3a5f] uppercase tracking-wider">
                TechFest 2027 &rarr;
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* Primary Deep Navy Navigation Bar with Gold Links + Separated Admin Pill */}
      <nav
        aria-label="Primary Conference Navigation"
        className="bg-[#0b2545] border-b border-white/10 relative"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-10 gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden inline-flex items-center gap-2 text-sm font-semibold text-[#e5a916]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span>Menu</span>
          </button>

          {/* Public Conference Links */}
          <div className="hidden md:flex flex-1 items-center justify-center gap-1 lg:gap-2 h-full">
            <Link
              to="/"
              className="vcet-transition px-2.5 h-full inline-flex items-center text-xs lg:text-sm font-semibold text-[#fbbf24] hover:text-white border-b-2 border-transparent hover:border-[#fbbf24]"
            >
              Home
            </Link>

            {NAV_GROUPS.map((group) => {
              const isOpen = openMenu === group.id;
              if (!group.items) {
                return (
                  <a
                    key={group.id}
                    href={group.href}
                    className="vcet-transition px-2.5 h-full inline-flex items-center text-xs lg:text-sm font-semibold text-[#fbbf24] hover:text-white border-b-2 border-transparent hover:border-[#fbbf24] whitespace-nowrap"
                  >
                    {group.label}
                  </a>
                );
              }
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
                    className="vcet-transition px-2.5 h-full inline-flex items-center gap-1 text-xs lg:text-sm font-semibold text-[#fbbf24] hover:text-white border-b-2 border-transparent hover:border-[#fbbf24] whitespace-nowrap"
                  >
                    {group.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {isOpen && (
                    <div
                      onMouseLeave={() => setOpenMenu(null)}
                      className="vcet-dropdown-enter absolute left-0 top-full w-72 bg-[#f7f9fc] text-[#0f233c] rounded-b-lg shadow-xl border border-slate-300 border-t-2 border-t-[#e5a916] p-3 z-50"
                    >
                      {group.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="vcet-transition block p-2 rounded-md hover:bg-[#e9eef5]"
                        >
                          <div className="text-xs font-bold text-[#0b2545]">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-600 mt-0.5">
                            {item.description}
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Visually Separated Admin Pill on the Far Right */}
          <div className="shrink-0 flex items-center">
            <Link
              to={location.pathname === '/admin' ? '/' : '/admin'}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#e5a916]/60 bg-[#0d2b4d] hover:bg-[#1e3a5f] text-xs font-bold text-white transition-colors whitespace-nowrap shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#e5a916]" />
              <span>{location.pathname === '/admin' ? 'Back to Site' : 'Admin'}</span>
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#0d2b4d] border-t border-white/10 px-4 py-3 space-y-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block py-1 text-sm font-semibold text-[#e5a916]"
            >
              Home
            </Link>
            {NAV_GROUPS.map((g) => (
              <a
                key={g.id}
                href={g.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1 text-sm font-semibold text-[#e5a916]"
              >
                {g.label}
              </a>
            ))}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block py-1 text-sm font-semibold text-white"
            >
              Admin Portal
            </Link>
          </div>
        )}
      </nav>

      {/* Secondary Dark Navy Announcement + Search Bar (matching reference layout) */}
      <div className="bg-[#081b33] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0 w-full sm:w-auto">
            <span className="px-2 py-0.5 rounded-full bg-[#e5a916] text-[#0b2545] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
              NEW
            </span>
            <a
              href={latestNotice?.link || '#notices'}
              className="text-xs sm:text-sm font-medium text-slate-100 hover:text-[#e5a916] truncate transition-colors"
            >
              {latestNotice?.title ||
                'Paper Submission Deadline: 31 January 2027 | Organised under VIDYASTRA 2027'}
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="vcet-transition w-full sm:w-56 px-3 py-1.5 rounded bg-[#eef2f6] hover:bg-[#f7f9fc] text-slate-600 hover:text-[#0b2545] text-xs flex items-center justify-between shadow-sm border border-slate-300/60 shrink-0"
          >
            <span>Search</span>
            <Search className="w-3.5 h-3.5 text-slate-500" />
          </button>
        </div>
      </div>
    </header>
  );
};
