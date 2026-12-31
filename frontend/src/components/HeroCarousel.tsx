import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Star,
} from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

interface HeroSlide {
  eyebrow: string;
  tagline: string;
  headline: string;
  subheadline: string;
  dateVenue: string;
  organisedLine: string;
  imagePath: string;
  imageAlt: string;
  caption: string;
}

const SLIDES: HeroSlide[] = [
  {
    eyebrow: 'VIDYASTRA 2027 • VCET TECHFEST CONFERENCE',
    tagline: 'Advancing sustainable intelligence across science, engineering & management.',
    headline: CONFERENCE_META.shortName,
    subheadline: CONFERENCE_META.fullTitle,
    dateVenue: `${CONFERENCE_META.date} • Mode: ${CONFERENCE_META.mode}`,
    organisedLine: `Organised by Vidyavardhini's College of Engineering and Technology (VCET) under ${CONFERENCE_META.organisedUnder}`,
    imagePath: '/assets/hero/slide-1.jpg',
    imageAlt: 'VCET Auditorium and NEXUS-AI 2027 Conference Stage',
    caption: 'VCET Campus, Vasai Road (W) — NEXUS-AI 2027 under VIDYASTRA 2027',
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
    imagePath: '/assets/hero/slide-2.jpg',
    imageAlt: 'Technical paper presentations and interdisciplinary sessions at VCET',
    caption: 'Nine Interdisciplinary Tracks — Paper Submission Open till 31 Jan 2027',
  },
  {
    eyebrow: 'HYBRID MODE • ONLINE & OFFLINE PARTICIPATION',
    tagline: 'Connecting global scholars and industry delegates at VCET.',
    headline: 'Hybrid Conference 2027',
    subheadline:
      'Join in person at Vidyavardhini’s College of Engineering & Technology, Vasai Road (W), or present virtually across all conference tracks.',
    dateVenue: 'Registration & Camera-Ready Submission: 28 February 2027',
    organisedLine:
      'Faculty / Researchers: ₹2,000 • Students: ₹1,500 • Industry Delegates: ₹3,000',
    imagePath: '/assets/hero/slide-3.jpg',
    imageAlt: 'Hybrid conference sessions and delegate networking at VCET',
    caption: 'Hybrid Mode (Online & Offline) — Saturday, 20 March 2027',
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
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % SLIDES.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const slide = SLIDES[active];
  const imgFailed = Boolean(failedImages[active]);

  return (
    <section className="relative bg-[#0b2545] text-white pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f1f5f9] border-l-2 border-[#e5a916] pl-2.5">
              <Star className="w-3.5 h-3.5 text-[#e5a916] fill-[#e5a916]" />
              <span>{slide.eyebrow}</span>
            </div>

            <p className="text-sm sm:text-base font-medium text-slate-200">
              {slide.tagline}
            </p>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#f1f5f9] leading-none">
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

          {/* Right Framed Photo Carousel */}
          <div className="lg:col-span-6">
            <div
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="NEXUS-AI 2027 Conference Highlights"
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative rounded-xl overflow-hidden border-2 border-white/80 shadow-2xl bg-[#081b33] aspect-[16/10] focus:outline-none focus:ring-2 focus:ring-[#e5a916]"
            >
              {!imgFailed ? (
                <img
                  src={slide.imagePath}
                  alt={slide.imageAlt}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [active]: true }))
                  }
                  className="w-full h-full object-cover object-center transition-opacity duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0d2b4d] via-[#12355e] to-[#081b33] flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-[#e5a916]/50 flex items-center justify-center mb-3">
                    <ImageIcon className="w-6 h-6 text-[#e5a916]" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#f1f5f9] border-b-2 border-[#e5a916] pb-1">
                    VCET Campus &amp; Conference Media Slot
                  </div>
                  <p className="text-sm sm:text-base font-bold text-white mt-1.5 max-w-md">
                    {slide.caption}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-2 font-mono bg-[#081b33]/70 px-2.5 py-1 rounded border border-white/10">
                    Add photo at frontend/public{slide.imagePath}
                  </p>
                </div>
              )}

              {/* Bottom Caption + Controls Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061529]/95 via-[#061529]/60 to-transparent px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  {SLIDES.map((s, idx) => (
                    <button
                      key={s.imagePath}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setActive(idx)}
                      className={`h-2 rounded-full transition-all ${
                        active === idx
                          ? 'w-7 bg-[#e5a916]'
                          : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                  <span className="hidden sm:inline text-[11px] text-slate-200 truncate ml-2">
                    {slide.caption}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="p-1.5 rounded bg-[#081b33]/85 hover:bg-[#0b2545] text-white border border-white/25 transition-colors"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="p-1.5 rounded bg-[#081b33]/85 hover:bg-[#0b2545] text-white border border-white/25 transition-colors"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Card Overlapping Stat Strip */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mb-24 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="vcet-transition rounded-lg bg-[#f5efe0] border border-[#d8cbb0] shadow-institutional px-4 py-4 text-center hover:-translate-y-0.5"
            >
              <div className="text-base sm:text-xl font-extrabold text-[#0b2545]">
                {stat.value}
              </div>
              <div className="text-xs text-[#334155] font-medium mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
