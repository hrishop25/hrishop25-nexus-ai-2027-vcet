import React, { useState } from 'react';
import { Award, Users } from 'lucide-react';
import { CommitteeMember } from '../data/conferenceData';
import { usePortal } from '../context/PortalContext';

const getInitials = (name: string) => {
  const cleaned = name.replace(/^(Shri\.|Dr\.|Prof\.|Smt\.)\s*/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const PortraitCard: React.FC<{ member: CommitteeMember }> = ({ member }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const badgeStyle =
    member.roleBadge === 'Chief Patron'
      ? 'bg-[#e5a916] text-[#0b2545]'
      : member.roleBadge === 'General Chair'
      ? 'bg-[#0b2545] text-[#e5a916] border border-[#e5a916]/60'
      : 'bg-[#1e3a5f] text-white';

  return (
    <article className="vcet-card rounded-xl overflow-hidden flex flex-col">
      {/* Portrait Slot (aspect-[4/5], object-cover object-top) */}
      <div className="relative aspect-[4/5] w-full bg-gradient-to-b from-[#0d2b4d] to-[#081b33] overflow-hidden">
        {!imgFailed && member.photoPath ? (
          <img
            src={member.photoPath}
            alt={`${member.name} — ${member.roleBadge}`}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
            <svg
              viewBox="0 0 100 100"
              className="w-20 h-20 mb-2"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="#0b2545"
                stroke="#e5a916"
                strokeWidth="2.5"
              />
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.2"
                strokeDasharray="2 3"
              />
              <text
                x="50"
                y="57"
                textAnchor="middle"
                fill="#e5a916"
                fontSize="24"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {getInitials(member.name)}
              </text>
            </svg>
            <span className="text-[10px] uppercase tracking-widest text-slate-300 font-semibold">
              VCET Leadership
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${badgeStyle}`}
          >
            <Award className="w-3 h-3" />
            {member.roleBadge}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-2 bg-[#0b2545]">
        <div>
          <h3 className="text-base font-extrabold text-[#fbbf24] leading-snug">
            {member.name}
          </h3>
          <p className="text-xs font-bold text-[#fde68a] mt-0.5">
            {member.designation}
          </p>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed pt-1.5 border-t border-white/15">
          {member.bio}
        </p>
      </div>
    </article>
  );
};

export const CommitteeSection: React.FC = () => {
  const { committee } = usePortal();

  const chiefPatron = committee.filter((m) => m.roleBadge === 'Chief Patron');
  const patrons = committee.filter((m) => m.roleBadge === 'Patron');
  const generalChair = committee.filter((m) => m.roleBadge === 'General Chair');

  return (
    <section id="committee" className="py-16 bg-[#d2dce9] border-b border-[#b0c0d4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="rounded-xl bg-[#0b2545] border border-[#1e3a5f] p-5 sm:p-6 shadow-card space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fde68a]">
            <Users className="w-4 h-4 text-[#fbbf24]" />
            Committee &amp; Leadership
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#fbbf24] tracking-tight">
            Patrons &amp; Conference Chairs
          </h2>
          <p className="text-sm text-[#fef3c7]">
            Guided by the Vidyavardhini Trust leadership and VCET institutional
            administration.
          </p>
        </div>

        {/* Chief Patron & General Chair Highlight Row */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
          {chiefPatron.map((member) => (
            <PortraitCard key={member.id} member={member} />
          ))}
          {generalChair.map((member) => (
            <PortraitCard key={member.id} member={member} />
          ))}
        </div>

        {/* Patrons Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h3 className="px-3.5 py-1.5 rounded-md bg-[#0b2545] text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#fbbf24]">
              Patrons — Vidyavardhini Trust
            </h3>
            <div className="h-px flex-1 bg-slate-300" />
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {patrons.map((member) => (
              <PortraitCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
