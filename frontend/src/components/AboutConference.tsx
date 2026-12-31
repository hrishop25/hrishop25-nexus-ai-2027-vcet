import React from 'react';
import { Award, BookOpen, Building2, Cpu, Globe2 } from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

export const AboutConference: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-[#d2dce9] border-b border-[#b0c0d4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Editorial Overview */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-xl bg-[#0b2545] border border-[#1e3a5f] p-5 sm:p-6 shadow-card space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fde68a]">
                <span className="w-6 h-0.5 bg-[#fbbf24]" />
                About the Conference
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#fbbf24] tracking-tight leading-snug">
                {CONFERENCE_META.shortName}:{' '}
                <span className="text-[#fef3c7] font-bold">
                  {CONFERENCE_META.fullTitle}
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Hosted by{' '}
              <strong className="text-[#0f233c]">
                Vidyavardhini&apos;s College of Engineering and Technology (VCET)
              </strong>{' '}
              and organised under{' '}
              <strong className="text-[#0f233c]">
                {CONFERENCE_META.organisedUnder}
              </strong>{' '}
              NEXUS-AI 2027 provides an international forum for academicians, researchers,
              practitioners, and students to present advances in intelligent computing,
              sustainable engineering, applied sciences, and management.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="vcet-transition rounded-lg bg-[#0b2545] border border-[#1e3a5f] p-4 space-y-1.5 shadow-card hover:-translate-y-0.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#fbbf24]">
                  <Globe2 className="w-4 h-4 text-[#fbbf24]" />
                  Hybrid Participation
                </div>
                <p className="text-xs text-[#fef3c7] leading-relaxed">
                  Conducted in <strong>{CONFERENCE_META.mode}</strong> on{' '}
                  <strong>{CONFERENCE_META.date}</strong>, enabling both on-campus
                  presentations and global virtual attendance.
                </p>
              </div>

              <div className="vcet-transition rounded-lg bg-[#0b2545] border border-[#1e3a5f] p-4 space-y-1.5 shadow-card hover:-translate-y-0.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#fbbf24]">
                  <Cpu className="w-4 h-4 text-[#fbbf24]" />
                  VIDYASTRA 2027 Flagship
                </div>
                <p className="text-xs text-[#fef3c7] leading-relaxed">
                  Integrated with <strong>{CONFERENCE_META.organisedUnder}</strong>{' '}
                  fostering technical innovation across nine dedicated research tracks.
                </p>
              </div>
            </div>
          </div>

          {/* Publication & Institutional Card */}
          <div id="publication" className="lg:col-span-5 space-y-5">
            <div className="rounded-xl bg-[#0b2545] text-[#f1f5f9] p-6 shadow-institutional border border-[#1e3a5f]">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-[#e5a916]/15 text-[#e5a916]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#e5a916] text-[#0b2545] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                    Publication Details
                  </span>
                  <h3 className="text-base font-bold text-[#f1f5f9]">
                    Peer-Reviewed Proceedings
                  </h3>
                </div>
              </div>

              <blockquote className="text-sm text-slate-200 leading-relaxed border-l-2 border-[#e5a916] pl-4 py-1">
                {CONFERENCE_META.publicationStatement}
              </blockquote>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300">
                <Award className="w-4 h-4 text-[#e5a916] shrink-0" />
                <span>Double-blind peer review by domain experts across all 9 tracks</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#153257] border border-[#2c4f7c] p-5 flex items-start gap-3.5 text-[#f1f5f9] shadow-card">
              <Building2 className="w-5 h-5 text-[#fbbf24] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#fbbf24]">Host Institution</h4>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {CONFERENCE_META.venue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
