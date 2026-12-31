import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Globe,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

interface HeroSlide {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const SLIDES: HeroSlide[] = [
  {
    badge: 'Organised Under VIDYASTRA 2027, the TechFest of VCET',
    headline: CONFERENCE_META.shortName,
    subheadline: CONFERENCE_META.fullTitle,
    primaryCta: { label: 'Explore 9 Conference Tracks', href: '#tracks' },
    secondaryCta: { label: 'Important Dates & Submission', href: '#dates' },
  },
  {
    badge: 'Hybrid Mode (Online & Offline) • Saturday, 20 March 2027',
    headline: 'Interdisciplinary Research for Sustainable Development',
    subheadline:
      'Bringing together researchers, academicians, and industry delegates across Computer, IT, AI/DS, EXTC, Mechanical, Civil, Applied Sciences, and Management.',
    primaryCta: { label: 'View Registration Fees', href: '#register' },
    secondaryCta: { label: 'Publication Details', href: '#publication' },
  },
  {
    badge: 'Scopus-Indexed Proceedings Consideration',
    headline: 'Vidyavardhini’s College of Engineering & Technology',
    subheadline:
      'An Autonomous Institute Affiliated to University of Mumbai, Approved by AICTE & DTE, NBA & NAAC Accredited — Vasai Road (W), Maharashtra.',
    primaryCta: { label: 'Meet the Leadership Committee', href: '#committee' },
    secondaryCta: { label: 'Campus & Venue Info', href: '#venue' },
  },
];

export const HeroCarousel: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[active];

  return (
    <section className="relative bg-gradient-to-br from-[#081b33] via-[#0b2545] to-[#1e3a5f] text-white overflow-hidden">
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(229,169,22,0.55) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-[#e5a916]/40 text-[#fef8e7] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#e5a916]" />
              <span>{slide.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              {slide.headline}
            </h2>

            <p className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed font-normal">
              {slide.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={slide.primaryCta.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#e5a916] hover:bg-[#cf950b] text-[#0b2545] font-bold text-sm transition-colors shadow-md"
              >
                {slide.primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={slide.secondaryCta.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                {slide.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Right Key Fact Card */}
          <div className="lg:col-span-4">
            <div className="bg-[#081b33]/80 backdrop-blur-md border border-white/15 rounded-xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#e5a916]">
                  Conference Snapshot
                </span>
                <span className="px-2 py-0.5 rounded bg-[#e5a916]/20 text-[#e5a916] text-[11px] font-bold">
                  HYBRID 2027
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#e5a916] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-300">Conference Date</div>
                    <div className="font-bold text-white">{CONFERENCE_META.date}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#e5a916] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-300">Mode</div>
                    <div className="font-bold text-white">{CONFERENCE_META.mode}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#e5a916] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-300">Venue</div>
                    <div className="font-medium text-slate-100 text-xs leading-relaxed">
                      {CONFERENCE_META.venue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActive(idx)}
                className={`h-2 rounded-full transition-all ${
                  active === idx ? 'w-8 bg-[#e5a916]' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
              className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
