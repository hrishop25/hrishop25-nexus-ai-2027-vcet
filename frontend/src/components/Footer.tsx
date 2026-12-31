import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { CONFERENCE_META } from '../data/conferenceData';

export const Footer: React.FC = () => {
  return (
    <footer id="venue" className="bg-[#081b33] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-12 gap-8">
        {/* Institutional Block */}
        <div className="md:col-span-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#f1f5f9] border-l-2 border-[#e5a916] pl-2.5">
            {CONFERENCE_META.shortName} • VIDYASTRA 2027
          </div>
          <h3 className="text-lg font-extrabold text-white leading-snug">
            Vidyavardhini&apos;s College of Engineering and Technology (VCET)
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {CONFERENCE_META.fullTitle}
          </p>
          <div className="flex items-start gap-2 text-xs text-slate-300 pt-2">
            <MapPin className="w-4 h-4 text-[#e5a916] shrink-0 mt-0.5" />
            <span>{CONFERENCE_META.venue}</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Conference Links
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            <li>
              <a href="/#about" className="hover:text-[#e5a916] transition-colors">
                About NEXUS-AI 2027
              </a>
            </li>
            <li>
              <a href="/#tracks" className="hover:text-[#e5a916] transition-colors">
                9 Conference Tracks
              </a>
            </li>
            <li>
              <a href="/#dates" className="hover:text-[#e5a916] transition-colors">
                Important Dates
              </a>
            </li>
            <li>
              <a href="/#committee" className="hover:text-[#e5a916] transition-colors">
                Patrons &amp; Leadership
              </a>
            </li>
            <li>
              <a href="/#register" className="hover:text-[#e5a916] transition-colors">
                Registration Fees
              </a>
            </li>
          </ul>
        </div>

        {/* Contact & Admin */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Official Correspondence
          </h4>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#e5a916]" />
              <span>Mode: {CONFERENCE_META.mode}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#e5a916]" />
              <span>nexusai2027@vcet.edu.in</span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              to="/admin"
              className="vcet-transition inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0b2545] border border-white/20 hover:border-[#e5a916] text-xs font-bold text-[#f1f5f9]"
            >
              <ShieldCheck className="w-4 h-4 text-[#e5a916]" />
              Committee Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#061529]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>
            &copy; 2027 Vidyavardhini&apos;s College of Engineering &amp; Technology, Vasai
            Road. All rights reserved.
          </span>
          <span>NEXUS-AI 2027 • Organised under VIDYASTRA 2027</span>
        </div>
      </div>
    </footer>
  );
};
