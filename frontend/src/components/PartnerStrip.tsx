import React from 'react';

const PARTNERS = [
  {
    name: 'VCET Vasai Road',
    role: 'Host Institution (Autonomous)',
  },
  {
    name: 'VIDYASTRA 2027',
    role: 'TechFest of VCET',
  },
  {
    name: 'University of Mumbai',
    role: 'Affiliating University',
  },
  {
    name: 'NBA & NAAC Accredited',
    role: 'Quality Assurance',
  },
  {
    name: 'Scopus Proceedings',
    role: 'Publication Partner (To Be Announced)',
  },
];

export const PartnerStrip: React.FC = () => {
  return (
    <section className="py-10 bg-[#dfe6f0] border-b border-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#1e3a5f] mb-6">
          Institutional Affiliations &amp; Conference Ecosystem
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="vcet-card p-4 rounded-lg text-center flex flex-col items-center justify-center"
            >
              <div className="text-sm font-extrabold text-[#0f233c]">
                {partner.name}
              </div>
              <div className="text-[11px] text-[#334155] mt-0.5">{partner.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
