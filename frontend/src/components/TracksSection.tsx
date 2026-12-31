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
    <section id="tracks" className="py-16 bg-[#f8fafc] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
              <Layers className="w-4 h-4 text-[#e5a916]" />
              Call for Papers
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2545] tracking-tight">
              Nine Interdisciplinary Conference Tracks
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Original, unpublished research manuscripts are invited across all nine
              departments and thematic tracks of NEXUS-AI 2027.
            </p>
          </div>

          {/* Inline Track Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter tracks or keywords..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0b2545]"
            />
          </div>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {DOMAINS.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                  active
                    ? 'bg-[#0b2545] text-[#e5a916] border-[#0b2545]'
                    : 'bg-white text-slate-600 border-slate-300 hover:border-[#0b2545] hover:text-[#0b2545]'
                }`}
              >
                {domain}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-semibold text-slate-500">
            Showing {filteredTracks.length} of {CONFERENCE_TRACKS.length} tracks
          </span>
        </div>

        {/* Tracks Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTracks.map((track) => (
            <article
              key={track.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-card hover:shadow-institutional hover:border-[#1e3a5f] transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded bg-[#0b2545] text-[#e5a916] text-xs font-extrabold">
                    Track 0{track.id}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {track.domain}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[#0b2545] leading-snug">
                    {track.department}
                  </h3>
                  <p className="text-sm text-slate-700 font-medium mt-1.5 leading-relaxed">
                    {track.title}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                {track.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2 py-0.5 rounded bg-[#f8fafc] border border-slate-200 text-[11px] font-medium text-slate-600"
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
