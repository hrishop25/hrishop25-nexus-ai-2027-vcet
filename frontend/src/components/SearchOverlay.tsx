import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  IndianRupee,
  Layers,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  CONFERENCE_TRACKS,
  IMPORTANT_DATES,
  REGISTRATION_FEES,
} from '../data/conferenceData';
import { usePortal } from '../context/PortalContext';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const { committee } = usePortal();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      }
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        tracks: CONFERENCE_TRACKS.slice(0, 3),
        dates: IMPORTANT_DATES.slice(0, 2),
        fees: REGISTRATION_FEES,
        committee: committee.slice(0, 3),
      };
    }
    return {
      tracks: CONFERENCE_TRACKS.filter(
        (t) =>
          t.department.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.domain.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q))
      ),
      dates: IMPORTANT_DATES.filter(
        (d) =>
          d.milestone.toLowerCase().includes(q) ||
          d.date.toLowerCase().includes(q) ||
          d.note.toLowerCase().includes(q)
      ),
      fees: REGISTRATION_FEES.filter(
        (f) =>
          f.category.toLowerCase().includes(q) ||
          f.amount.toLowerCase().includes(q) ||
          f.inclusions.some((inc) => inc.toLowerCase().includes(q))
      ),
      committee: committee.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.roleBadge.toLowerCase().includes(q) ||
          c.designation.toLowerCase().includes(q)
      ),
    };
  }, [query, committee]);

  if (!open) return null;

  const totalCount =
    results.tracks.length +
    results.dates.length +
    results.fees.length +
    results.committee.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#081b33]/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div
        className="vcet-dropdown-enter w-full max-w-3xl bg-[#f7f9fc] rounded-xl shadow-2xl border border-slate-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-300 bg-[#e9eef5]">
          <Search className="w-5 h-5 text-[#0b2545]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tracks, important dates, registration fees, or committee members..."
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-slate-200 text-slate-500"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-4 space-y-5">
          {totalCount === 0 && (
            <div className="text-center py-8 text-sm text-slate-500">
              No matching tracks, dates, fees, or committee members found for &ldquo;{query}&rdquo;.
            </div>
          )}

          {results.tracks.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1e3a5f] mb-2">
                <Layers className="w-3.5 h-3.5 text-[#e5a916]" />
                Conference Tracks ({results.tracks.length})
              </div>
              <div className="space-y-1.5">
                {results.tracks.map((track) => (
                  <a
                    key={track.id}
                    href="/#tracks"
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-slate-200 hover:border-[#0b2545] hover:bg-[#f8fafc] transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#0b2545]">
                        Track {track.id}: {track.department}
                      </span>
                      <p className="text-xs text-slate-600 mt-0.5">{track.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {results.dates.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1e3a5f] mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#e5a916]" />
                Important Dates ({results.dates.length})
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {results.dates.map((d) => (
                  <a
                    key={d.id}
                    href="/#dates"
                    onClick={onClose}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-[#0b2545] bg-white"
                  >
                    <div className="text-xs font-bold text-[#0b2545]">{d.milestone}</div>
                    <div className="text-xs font-semibold text-[#cf950b] mt-0.5">{d.date}</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {results.fees.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1e3a5f] mb-2">
                <IndianRupee className="w-3.5 h-3.5 text-[#e5a916]" />
                Registration Fees ({results.fees.length})
              </div>
              <div className="grid sm:grid-cols-3 gap-2">
                {results.fees.map((f) => (
                  <a
                    key={f.id}
                    href="/#register"
                    onClick={onClose}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-[#0b2545] bg-white"
                  >
                    <div className="text-xs font-semibold text-slate-700">{f.category}</div>
                    <div className="text-sm font-extrabold text-[#0b2545] mt-0.5">{f.amount}</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {results.committee.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1e3a5f] mb-2">
                <Users className="w-3.5 h-3.5 text-[#e5a916]" />
                Committee &amp; Leadership ({results.committee.length})
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {results.committee.map((m) => (
                  <a
                    key={m.id}
                    href="/#committee"
                    onClick={onClose}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-[#0b2545] bg-white"
                  >
                    <div className="text-xs font-bold text-[#0b2545]">{m.name}</div>
                    <div className="text-[11px] text-slate-600">
                      {m.roleBadge} — {m.designation}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
