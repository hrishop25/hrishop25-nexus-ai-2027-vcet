import React from 'react';
import { Megaphone } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export const AnnouncementStrip: React.FC = () => {
  const { announcements } = usePortal();

  if (!announcements.length) return null;

  const items = [...announcements, ...announcements];

  return (
    <div className="bg-[#f8fafc] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-stretch">
        <div className="bg-[#0d2b4d] text-white px-3 sm:px-4 py-2 flex items-center gap-2 shrink-0 z-10 shadow-sm">
          <Megaphone className="w-4 h-4 text-[#e5a916]" />
          <span className="text-xs font-extrabold tracking-wider uppercase">
            Announcements
          </span>
        </div>

        <div className="flex-1 overflow-hidden relative py-2">
          <div className="animate-ticker flex items-center gap-8 px-4">
            {items.map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={item.link || '#notices'}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0b2545] hover:text-[#1e3a5f] whitespace-nowrap"
              >
                <span className="px-1.5 py-0.5 rounded bg-[#e5a916] text-[#0b2545] text-[10px] font-extrabold uppercase tracking-wide">
                  {item.tag === 'NEW' ? 'NEW' : item.tag}
                </span>
                <span>{item.title}</span>
                <span className="text-slate-300">•</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
