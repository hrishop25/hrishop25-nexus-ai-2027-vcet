import React from 'react';
import { Award, BookOpen, Building2, Cpu, Globe2 } from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

export const AboutConference: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Editorial Overview */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e3a5f]">
              <span className="w-6 h-0.5 bg-[#e5a916]" />
              About the Conference
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2545] tracking-tight leading-snug">
              {CONFERENCE_META.shortName}:{' '}
              <span className="text-[#1e3a5f] font-bold">
                {CONFERENCE_META.fullTitle}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Hosted by{' '}
              <strong className="text-[#0b2545]">
                Vidyavardhini&apos;s College of Engineering and Technology (VCET)
              </strong>{' '}
              and organised under{' '}
              <strong className="text-[#0b2545]">
                {CONFERENCE_META.organisedUnder}
              </strong>{' '}
              NEXUS-AI 2027 provides an international forum for academicians, researchers,
              practitioners, and students to present advances in intelligent computing,
              sustainable engineering, applied sciences, and management.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-[#f8fafc] border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0b2545]">
                  <Globe2 className="w-4 h-4 text-[#e5a916]" />
                  Hybrid Participation
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Conducted in <strong>{CONFERENCE_META.mode}</strong> on{' '}
                  <strong>{CONFERENCE_META.date}</strong>, enabling both on-campus
                  presentations and global virtual attendance.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafc] border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0b2545]">
                  <Cpu className="w-4 h-4 text-[#e5a916]" />
                  VIDYASTRA 2027 Flagship
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Integrated with <strong>{CONFERENCE_META.organisedUnder}</strong>{' '}
                  fostering technical innovation across nine dedicated research tracks.
                </p>
              </div>
            </div>
          </div>

          {/* Publication & Institutional Card */}
          <div id="publication" className="lg:col-span-5 space-y-5">
            <div className="rounded-xl bg-[#0b2545] text-white p-6 shadow-institutional border border-[#1e3a5f]">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-[#e5a916]/15 text-[#e5a916]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#e5a916]">
                    Publication Details
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Peer-Reviewed Proceedings
                  </h3>
                </div>
              </div>

              <blockquote className="text-sm text-slate-100 leading-relaxed border-l-2 border-[#e5a916] pl-4 py-1">
                {CONFERENCE_META.publicationStatement}
              </blockquote>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300">
                <Award className="w-4 h-4 text-[#e5a916] shrink-0" />
                <span>Double-blind peer review by domain experts across all 9 tracks</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-5 flex items-start gap-3.5">
              <Building2 className="w-5 h-5 text-[#0b2545] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#0b2545]">Host Institution</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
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
