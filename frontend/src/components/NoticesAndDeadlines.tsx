import React from 'react';
import { Bell, CalendarClock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { IMPORTANT_DATES } from '../data/conferenceData';
import { usePortal } from '../context/PortalContext';

export const NoticesAndDeadlines: React.FC = () => {
  const { announcements } = usePortal();

  return (
    <section id="notices" className="py-14 bg-[#dce4ef] border-b border-[#b8c7da]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Notices & Circulars */}
          <div className="lg:col-span-7 bg-[#edf2f8] rounded-xl border border-[#b8c7da] shadow-card overflow-hidden flex flex-col">
            <div className="bg-[#0b2545] text-[#f1f5f9] px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-[#fbbf24]" />
                <h3 className="font-bold text-sm sm:text-base tracking-tight text-[#fbbf24]">
                  Notices &amp; Conference Updates
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#fbbf24] text-[#0b2545] text-[10px] font-extrabold uppercase tracking-wider">
                Official Bulletin
              </span>
            </div>

            <div className="divide-y divide-slate-200/80 flex-1">
              {announcements.map((item) => (
                <div
                  key={item.id}
                  className="vcet-transition p-4 sm:p-5 hover:bg-[#eaf0f7] flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${
                          item.tag === 'NEW'
                            ? 'bg-[#e5a916] text-[#0b2545]'
                            : 'bg-[#0b2545]/10 text-[#0b2545]'
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="text-xs font-medium text-slate-600">
                        {item.date}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#0b2545] border-l-2 border-[#fbbf24] pl-2.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#1e3a5f] leading-relaxed pl-3">
                      {item.summary}
                    </p>
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      aria-label={`Read more about ${item.title}`}
                      className="vcet-transition p-2 rounded-md border border-slate-300 bg-[#eef2f6] text-[#0b2545] hover:bg-[#0b2545] hover:text-white shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Important Dates (Tentative) */}
          <div
            id="dates"
            className="lg:col-span-5 bg-[#edf2f8] rounded-xl border border-[#b8c7da] shadow-card overflow-hidden flex flex-col"
          >
            <div className="bg-[#1e3a5f] text-[#f1f5f9] px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CalendarClock className="w-4 h-4 text-[#fbbf24]" />
                <h3 className="font-bold text-sm sm:text-base tracking-tight text-[#fbbf24]">
                  Important Dates (Tentative)
                </h3>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#fde68a]">
                2027 Schedule
              </span>
            </div>

            <div className="p-5 space-y-4 flex-1">
              {IMPORTANT_DATES.map((item) => (
                <div
                  key={item.id}
                  className={`vcet-transition p-4 rounded-lg border ${
                    item.highlight
                      ? 'bg-[#f5efe0] border-[#d49b12] shadow-sm'
                      : 'bg-[#f7f4eb]/70 border-[#e2d4b0] hover:border-[#d49b12]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          item.highlight ? 'text-[#d49b12]' : 'text-[#1e3a5f]/70'
                        }`}
                      />
                      <div>
                        <div
                          className={`text-sm font-bold ${
                            item.highlight ? 'text-[#0b2545]' : 'text-[#1e3a5f]'
                          }`}
                        >
                          {item.milestone}
                        </div>
                        <p className="text-xs text-[#334155]/90 mt-0.5">{item.note}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-extrabold whitespace-nowrap ${
                        item.highlight
                          ? 'bg-[#0b2545] text-[#fbbf24] shadow-sm'
                          : 'bg-[#1e3a5f]/85 text-[#fde68a]'
                      }`}
                    >
                      {item.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
