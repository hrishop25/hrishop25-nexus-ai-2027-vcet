import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

interface HeroSlide {
  eyebrow: string;
  tagline: string;
  headline: string;
  subheadline: string;
  dateVenue: string;
  organisedLine: string;
}

const SLIDES: HeroSlide[] = [
  {
    eyebrow: 'VIDYASTRA 2027 • VCET TECHFEST CONFERENCE',
    tagline: 'Advancing sustainable intelligence across science, engineering & management.',
    headline: CONFERENCE_META.shortName,
    subheadline: CONFERENCE_META.fullTitle,
    dateVenue: `${CONFERENCE_META.date} • Mode: ${CONFERENCE_META.mode}`,
    organisedLine: `Organised by Vidyavardhini's College of Engineering and Technology (VCET) under ${CONFERENCE_META.organisedUnder}`,
  },
  {
    eyebrow: 'NINE INTERDISCIPLINARY TRACKS • CALL FOR PAPERS',
    tagline: 'Peer-reviewed research for a resilient and sustainable future.',
    headline: 'Submit Your Research',
    subheadline:
      'Inviting original manuscripts across Computer, IT, AI/DS, CSE(DS), EXTC, Mechanical, Civil, Applied Sciences & Management.',
    dateVenue: 'Paper Submission Deadline: 31 January 2027 (Tentative)',
    organisedLine:
      'Selected peer-reviewed papers will be considered for publication in Scopus-indexed proceedings/book series.',
  },
];

const HERO_STATS = [
  { value: '9', label: 'Conference Tracks' },
  { value: 'Hybrid', label: 'Online & Offline Mode' },
  { value: '20 Mar 2027', label: 'VIDYASTRA 2027' },
  { value: 'Scopus-Indexed', label: 'Proceedings Consideration' },
];

export const HeroCarousel: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[active];

  return (
    <section className="relative bg-[#0b2545] text-white pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#e5a916]">
              <Star className="w-3.5 h-3.5 fill-[#e5a916]" />
              <span>{slide.eyebrow}</span>
            </div>

            <p className="text-sm sm:text-base font-medium text-slate-200">
              {slide.tagline}
            </p>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-none">
              {slide.headline}
            </h2>

            <p className="text-base sm:text-lg font-semibold text-slate-100 leading-snug">
              {slide.subheadline}
            </p>

            <div className="space-y-1.5 pt-1 text-xs sm:text-sm text-slate-300">
              <p className="font-semibold text-white/90">{slide.dateVenue}</p>
              <p className="leading-relaxed">{slide.organisedLine}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#tracks"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#e5a916] hover:bg-[#cf950b] text-[#0b2545] font-bold text-sm transition-colors shadow"
              >
                Explore 9 Tracks
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#123158] hover:bg-[#1e3a5f] border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                Registration &amp; Fees
              </a>
            </div>
          </div>

          {/* Right Framed Auditorium / Stage Visual */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border-2 border-white/80 shadow-2xl bg-[#081b33] aspect-[16/10]">
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full object-cover"
                role="img"
                aria-label="VCET Conference Auditorium Stage — NEXUS-AI 2027"
              >
                <defs>
                  <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e3a5f" />
                    <stop offset="100%" stopColor="#0b2545" />
                  </linearGradient>
                  <linearGradient id="stageGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5e34" />
                    <stop offset="100%" stopColor="#5c3d22" />
                  </linearGradient>
                </defs>

                {/* Auditorium ceiling & walls */}
                <rect width="800" height="500" fill="url(#wallGrad)" />
                <polygon points="0,0 800,0 710,90 90,90" fill="#081b33" opacity="0.65" />
                <rect x="90" y="90" width="620" height="230" fill="#0d2b4d" stroke="#e5a916" strokeOpacity="0.35" strokeWidth="2" />

                {/* Stage Backdrop Banner */}
                <rect x="195" y="112" width="410" height="175" rx="6" fill="#f8fafc" />
                <rect x="195" y="112" width="410" height="28" rx="6" fill="#0b2545" />
                <text x="400" y="130" textAnchor="middle" fill="#e5a916" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                  VIDYAVARDHINI&apos;S COLLEGE OF ENGINEERING &amp; TECHNOLOGY
                </text>
                <text x="400" y="178" textAnchor="middle" fill="#0b2545" fontSize="30" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                  NEXUS-AI 2027
                </text>
                <text x="400" y="204" textAnchor="middle" fill="#1e3a5f" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Next-Generation Intelligence for Sustainable Development
                </text>
                <rect x="305" y="222" width="190" height="24" rx="12" fill="#e5a916" />
                <text x="400" y="238" textAnchor="middle" fill="#0b2545" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                  VIDYASTRA 2027 • 20 MARCH 2027
                </text>

                {/* Left & Right Standees */}
                <rect x="115" y="150" width="62" height="125" rx="4" fill="#ffffff" />
                <rect x="115" y="150" width="62" height="22" rx="4" fill="#0b2545" />
                <text x="146" y="165" textAnchor="middle" fill="#e5a916" fontSize="8" fontWeight="800">VCET</text>
                <text x="146" y="205" textAnchor="middle" fill="#0b2545" fontSize="9" fontWeight="800">9 TRACKS</text>

                <rect x="623" y="150" width="62" height="125" rx="4" fill="#ffffff" />
                <rect x="623" y="150" width="62" height="22" rx="4" fill="#0b2545" />
                <text x="654" y="165" textAnchor="middle" fill="#e5a916" fontSize="8" fontWeight="800">HYBRID</text>
                <text x="654" y="205" textAnchor="middle" fill="#0b2545" fontSize="8.5" fontWeight="800">VIDYASTRA</text>

                {/* Stage Floor & Podium */}
                <polygon points="70,320 730,320 780,380 20,380" fill="url(#stageGrad)" />
                <rect x="275" y="280" width="250" height="40" fill="#e2e8f0" rx="3" />
                <rect x="155" y="268" width="38" height="58" fill="#475569" rx="2" />

                {/* Auditorium Seating Rows */}
                <rect x="0" y="380" width="800" height="120" fill="#081b33" />
                <g fill="#1e3a5f" opacity="0.9">
                  <rect x="55" y="395" width="300" height="22" rx="6" />
                  <rect x="445" y="395" width="300" height="22" rx="6" />
                  <rect x="35" y="428" width="320" height="24" rx="6" />
                  <rect x="445" y="428" width="320" height="24" rx="6" />
                  <rect x="15" y="463" width="340" height="26" rx="6" />
                  <rect x="445" y="463" width="340" height="26" rx="6" />
                </g>
              </svg>

              {/* Carousel arrows */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
                  className="p-1.5 rounded bg-[#081b33]/80 hover:bg-[#0b2545] text-white border border-white/20"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
                  className="p-1.5 rounded bg-[#081b33]/80 hover:bg-[#0b2545] text-white border border-white/20"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Card Overlapping Stat Strip (matching reference screenshot) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mb-24 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg bg-[#fef8e7] border border-amber-200/80 shadow-institutional px-4 py-4 text-center"
            >
              <div className="text-base sm:text-xl font-extrabold text-[#0b2545]">
                {stat.value}
              </div>
              <div className="text-xs text-slate-600 font-medium mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
