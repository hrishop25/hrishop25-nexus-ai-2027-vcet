import React, { useState } from 'react';
import { Check, IndianRupee, Send, CheckCircle2 } from 'lucide-react';
import { CONFERENCE_TRACKS, REGISTRATION_FEES } from '../data/conferenceData';
import { usePortal } from '../context/PortalContext';

export const RegistrationAndFees: React.FC = () => {
  const { submitQuery } = usePortal();
  const [form, setForm] = useState({
    name: '',
    email: '',
    affiliation: '',
    category: 'Paper Submission' as
      | 'Paper Submission'
      | 'Registration'
      | 'Publication'
      | 'General',
    track: CONFERENCE_TRACKS[0].department,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitQuery(form);
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      affiliation: '',
      category: 'Paper Submission',
      track: CONFERENCE_TRACKS[0].department,
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="register" className="py-16 bg-[#dce4ef] border-b border-[#b8c7da]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Registration Fees */}
        <div className="space-y-6">
          <div className="rounded-xl bg-[#0b2545] border border-[#1e3a5f] p-5 sm:p-6 shadow-card space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fde68a]">
              <IndianRupee className="w-4 h-4 text-[#fbbf24]" />
              Delegate Registration
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#fbbf24] tracking-tight">
              Registration Fees
            </h2>
            <p className="text-sm text-[#fef3c7]">
              Applicable for both Online and Offline (Hybrid) participants. Registration
              and Camera-Ready Submission deadline: <strong>28 February 2027</strong>.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REGISTRATION_FEES.map((fee, index) => {
              const cardTheme =
                index === 0
                  ? 'bg-[#0b2545] border-[#0b2545]'
                  : index === 1
                  ? 'bg-[#153257] border-[#2c4f7c]'
                  : 'bg-[#0d2645] border-[#1e3a5f]';
              return (
                <div
                  key={fee.id}
                  className={`vcet-transition rounded-xl p-6 flex flex-col justify-between border text-[#f1f5f9] shadow-institutional hover:-translate-y-0.5 ${cardTheme}`}
                >
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider border-l-2 border-[#fbbf24] pl-2 text-[#fde68a]">
                      Delegate Category
                    </div>
                    <h3 className="text-lg font-extrabold mt-1.5 text-[#fbbf24]">
                      {fee.category}
                    </h3>
                    <div className="mt-4 pb-4 border-b border-white/15 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-[#fef3c7]">
                        {fee.amount}
                      </span>
                      <span className="text-xs text-slate-300">
                        per paper / delegate
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                      {fee.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#fbbf24] shrink-0 mt-0.5" />
                          <span className="text-slate-200">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#query-desk"
                    className="vcet-transition mt-6 block text-center py-2.5 px-4 rounded-md font-bold text-sm bg-[#fbbf24] hover:bg-[#e5a916] text-[#0b2545] shadow-sm"
                  >
                    Inquire / Register
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Paper & Registration Query Desk (Complementary Steel-Blue / Slate Theme, Non-Yellow) */}
        <div
          id="query-desk"
          className="bg-gradient-to-br from-[#132f53] via-[#183a66] to-[#112947] rounded-xl border border-[#2e578a] shadow-institutional p-6 sm:p-8 text-[#f1f5f9]"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-block px-2.5 py-1 rounded bg-[#234b7a] border border-[#3d6ea8] text-[#e2e8f0] text-xs font-bold uppercase tracking-wider">
                Conference Helpdesk
              </span>
              <h3 className="text-xl font-extrabold text-[#f1f5f9]">
                Paper Submission &amp; Registration Query
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Have a question about manuscript formatting, track alignment, hybrid
                presentation logistics, or registration? Submit your query directly to the
                NEXUS-AI 2027 organizing desk.
              </p>
              {submitted && (
                <div className="p-3.5 rounded-lg bg-emerald-950/70 border border-emerald-400/50 text-emerald-200 text-xs sm:text-sm flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Query recorded! Our organizing committee will respond shortly.
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#bfdbfe] mb-1">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Dr. / Prof. / Student Name"
                  className="vcet-transition w-full px-3 py-2 rounded-md border border-[#335b8c] bg-[#0b203a]/90 text-sm text-[#f1f5f9] placeholder:text-slate-400 focus:outline-none focus:border-[#60a5fa]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#bfdbfe] mb-1">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@institution.edu"
                  className="vcet-transition w-full px-3 py-2 rounded-md border border-[#335b8c] bg-[#0b203a]/90 text-sm text-[#f1f5f9] placeholder:text-slate-400 focus:outline-none focus:border-[#60a5fa]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#bfdbfe] mb-1">
                  Institution / Organization *
                </label>
                <input
                  required
                  type="text"
                  value={form.affiliation}
                  onChange={(e) => setForm({ ...form, affiliation: e.target.value })}
                  placeholder="VCET / University / Company"
                  className="vcet-transition w-full px-3 py-2 rounded-md border border-[#335b8c] bg-[#0b203a]/90 text-sm text-[#f1f5f9] placeholder:text-slate-400 focus:outline-none focus:border-[#60a5fa]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#bfdbfe] mb-1">
                  Query Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as typeof form.category,
                    })
                  }
                  className="vcet-transition w-full px-3 py-2 rounded-md border border-[#335b8c] text-sm text-[#f1f5f9] bg-[#0b203a]/90 focus:outline-none focus:border-[#60a5fa]"
                >
                  <option value="Paper Submission">Paper Submission</option>
                  <option value="Registration">Registration</option>
                  <option value="Publication">Publication</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#bfdbfe] mb-1">
                  Relevant Track
                </label>
                <select
                  value={form.track}
                  onChange={(e) => setForm({ ...form, track: e.target.value })}
                  className="vcet-transition w-full px-3 py-2 rounded-md border border-[#335b8c] text-sm text-[#f1f5f9] bg-[#0b203a]/90 focus:outline-none focus:border-[#60a5fa]"
                >
                  {CONFERENCE_TRACKS.map((t) => (
                    <option key={t.id} value={t.department}>
                      Track {t.id}: {t.department}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#bfdbfe] mb-1">
                  Message / Query *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your question regarding NEXUS-AI 2027..."
                  className="vcet-transition w-full px-3 py-2 rounded-md border border-[#335b8c] bg-[#0b203a]/90 text-sm text-[#f1f5f9] placeholder:text-slate-400 focus:outline-none focus:border-[#60a5fa]"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="vcet-transition inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#2b5c94] hover:bg-[#366fb0] border border-[#60a5fa]/50 text-white font-bold text-sm shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Submit Query
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
