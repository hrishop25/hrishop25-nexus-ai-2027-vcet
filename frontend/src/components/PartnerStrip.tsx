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
    <section className="py-10 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
          Institutional Affiliations &amp; Conference Ecosystem
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="p-4 rounded-lg border border-slate-200 bg-[#f8fafc] text-center flex flex-col items-center justify-center"
            >
              <div className="text-sm font-extrabold text-[#0b2545]">
                {partner.name}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">{partner.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
