import React, { useMemo, useState } from 'react';
import { Layers, Search } from 'lucide-react';
import { CONFERENCE_TRACKS, Track } from '../data/conferenceData';

const DOMAINS: Array<'All' | Track['domain']> = [
  'All',
  'Computing & AI',
  'Core Engineering',
  'Sciences & Management',
];

export const TracksSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<'All' | Track['domain']>('All');
  const [filterText, setFilterText] = useState('');

  const filteredTracks = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return CONFERENCE_TRACKS.filter((track) => {
      const domainMatch = selectedDomain === 'All' || track.domain === selectedDomain;
      const textMatch =
        !q ||
        track.department.toLowerCase().includes(q) ||
        track.title.toLowerCase().includes(q) ||
        track.keywords.some((k) => k.toLowerCase().includes(q));
      return domainMatch && textMatch;
    });
  }, [selectedDomain, filterText]);

  return (
    <section id="tracks" className="py-16 bg-[#dce4ef] border-b border-[#b8c7da]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header Banner */}
        <div className="rounded-xl bg-[#0b2545] border border-[#1e3a5f] p-5 sm:p-6 shadow-card flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fde68a]">
              <Layers className="w-4 h-4 text-[#fbbf24]" />
              Call for Papers
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#fbbf24] tracking-tight">
              Nine Interdisciplinary Conference Tracks
            </h2>
            <p className="text-sm text-[#fef3c7] max-w-2xl">
              Original, unpublished research manuscripts are invited across all nine
              departments and thematic tracks of NEXUS-AI 2027.
            </p>
          </div>

          {/* Inline Track Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter tracks or keywords..."
              className="vcet-transition w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-[#f7f9fc] text-sm text-[#0f233c] placeholder:text-slate-500 focus:outline-none focus:border-[#fbbf24]"
            />
          </div>
        </div>

        {/* Muted Slate Domain Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 bg-[#dfe6f0] p-2.5 rounded-xl border border-slate-300">
          {DOMAINS.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`vcet-transition px-3.5 py-1.5 rounded-lg text-xs font-bold border ${
                  active
                    ? 'bg-[#0b2545] text-[#e5a916] border-[#0b2545] shadow-sm'
                    : 'bg-[#f7f9fc] text-[#334155] border-slate-300 hover:border-[#0b2545] hover:text-[#0b2545]'
                }`}
              >
                {domain}
              </button>
            );
          })}
          <span className="ml-auto px-2 text-xs font-semibold text-[#334155]">
            Showing {filteredTracks.length} of {CONFERENCE_TRACKS.length} tracks
          </span>
        </div>

        {/* Tracks Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTracks.map((track) => (
            <article
              key={track.id}
              className="vcet-card rounded-xl overflow-hidden flex flex-col justify-between"
            >
              {/* Deep Navy Header Band with Bright Golden-Yellow Main Heading + Complementary Subheading */}
              <div className="bg-[#0b2545] p-5 space-y-2.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded bg-[#fbbf24] text-[#0b2545] text-xs font-extrabold">
                    Track 0{track.id}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300">
                    {track.domain}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[#fbbf24] leading-snug">
                    {track.department}
                  </h3>
                  <p className="text-sm text-[#fef3c7] font-medium mt-1.5 leading-relaxed">
                    {track.title}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#f7f9fc] border-t border-slate-200 flex flex-wrap gap-1.5">
                {track.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2 py-0.5 rounded bg-[#eef2f6] border border-slate-300 text-[11px] font-medium text-[#334155]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
