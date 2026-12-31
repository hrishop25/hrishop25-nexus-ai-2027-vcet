import React, { useState } from 'react';
import {
  Bell,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { AnnouncementItem, CommitteeMember, PaperQuery } from '../data/conferenceData';

export const AdminPortal: React.FC = () => {
  const {
    adminToken,
    apiOnline,
    loginAdmin,
    logoutAdmin,
    announcements,
    addAnnouncement,
    deleteAnnouncement,
    committee,
    updateCommitteeMember,
    queries,
    updateQueryStatus,
  } = usePortal();

  const [email, setEmail] = useState('admin@vcet.edu.in');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'announcements' | 'queries' | 'committee'>(
    'announcements'
  );

  const [newAnn, setNewAnn] = useState<Omit<AnnouncementItem, 'id'>>({
    title: '',
    tag: 'NEW',
    date: '2027',
    summary: '',
    link: '#notices',
  });

  const [editingMember, setEditingMember] = useState<CommitteeMember | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await loginAdmin(email, password);
    if (!res.ok) setError(res.error || 'Authentication failed');
  };

  if (!adminToken) {
    return (
      <main className="min-h-[70vh] bg-[#f8fafc] flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-institutional overflow-hidden">
          <div className="bg-[#0b2545] text-white px-6 py-5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#e5a916] text-[#0b2545]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold">NEXUS-AI 2027 Admin Portal</h2>
              <p className="text-xs text-slate-300">
                JWT-Protected Committee Management Console
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div className="text-xs p-3 rounded-lg bg-[#f8fafc] border border-slate-200 text-slate-600">
              Mode:{' '}
              <strong className="text-[#0b2545]">
                {apiOnline
                  ? 'Connected to Express + MongoDB Backend'
                  : 'Standalone Local JWT Preview Mode'}
              </strong>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0b2545] mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#0b2545]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0b2545] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#0b2545]"
              />
            </div>

            <button
              type="submit"
              className="vcet-transition w-full py-2.5 px-4 rounded-md bg-[#e5a916] hover:bg-[#d49b12] text-[#0b2545] font-bold text-sm"
            >
              Sign In to Admin Console
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[75vh] bg-[#f8fafc] py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="bg-[#0b2545] text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-card">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#e5a916]" />
            <div>
              <h2 className="text-lg font-extrabold">
                NEXUS-AI 2027 Committee Admin Console
              </h2>
              <p className="text-xs text-slate-300">
                Manage announcements, paper/registration queries, and committee portraits/bios
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={logoutAdmin}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
          >
            <LogOut className="w-4 h-4 text-[#e5a916]" />
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('announcements')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors ${
              activeTab === 'announcements'
                ? 'bg-[#0b2545] text-[#e5a916] border-[#0b2545]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0b2545]'
            }`}
          >
            <Bell className="w-4 h-4" />
            Announcements ({announcements.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('queries')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors ${
              activeTab === 'queries'
                ? 'bg-[#0b2545] text-[#e5a916] border-[#0b2545]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0b2545]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Paper &amp; Registration Queries ({queries.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('committee')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors ${
              activeTab === 'committee'
                ? 'bg-[#0b2545] text-[#e5a916] border-[#0b2545]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0b2545]'
            }`}
          >
            <Users className="w-4 h-4" />
            Committee Portraits &amp; Bios ({committee.length})
          </button>
        </div>

        {/* Announcements Tab */}
        {activeTab === 'announcements' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await addAnnouncement(newAnn);
                setNewAnn({
                  title: '',
                  tag: 'NEW',
                  date: '2027',
                  summary: '',
                  link: '#notices',
                });
              }}
              className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-card h-fit"
            >
              <h3 className="text-sm font-extrabold text-[#0b2545]">
                Publish New Announcement
              </h3>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Title *
                </label>
                <input
                  required
                  type="text"
                  value={newAnn.title}
                  onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tag
                  </label>
                  <select
                    value={newAnn.tag}
                    onChange={(e) =>
                      setNewAnn({
                        ...newAnn,
                        tag: e.target.value as AnnouncementItem['tag'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm bg-white"
                  >
                    <option value="NEW">NEW</option>
                    <option value="DEADLINE">DEADLINE</option>
                    <option value="PUBLICATION">PUBLICATION</option>
                    <option value="VIDYASTRA">VIDYASTRA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Date Label
                  </label>
                  <input
                    type="text"
                    value={newAnn.date}
                    onChange={(e) => setNewAnn({ ...newAnn, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Summary *
                </label>
                <textarea
                  required
                  rows={3}
                  value={newAnn.summary}
                  onChange={(e) => setNewAnn({ ...newAnn, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#e5a916] hover:bg-[#cf950b] text-[#0b2545] font-bold text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Announcement
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 shadow-card">
              {announcements.map((a) => (
                <div key={a.id} className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-[#0b2545] text-[#e5a916] text-[10px] font-bold">
                      {a.tag}
                    </span>
                    <h4 className="text-sm font-bold text-[#0b2545] mt-1">{a.title}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{a.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteAnnouncement(a.id)}
                    className="p-2 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50"
                    aria-label="Delete announcement"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Queries Tab */}
        {activeTab === 'queries' && (
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 shadow-card">
            {queries.map((q) => (
              <div
                key={q.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#0b2545]">{q.name}</span>
                    <span className="text-xs text-slate-500">({q.email})</span>
                    <span className="px-2 py-0.5 rounded bg-[#f8fafc] border border-slate-200 text-[11px] font-semibold text-[#1e3a5f]">
                      {q.category} • {q.track}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{q.message}</p>
                </div>
                <select
                  value={q.status}
                  onChange={(e) =>
                    updateQueryStatus(q.id, e.target.value as PaperQuery['status'])
                  }
                  className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-bold text-[#0b2545] bg-white shrink-0"
                >
                  <option value="Open">Open</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* Committee Tab */}
        {activeTab === 'committee' && (
          <div className="grid md:grid-cols-2 gap-5">
            {committee.map((member) => {
              const isEditing = editingMember?.id === member.id;
              return (
                <div
                  key={member.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded bg-[#0b2545] text-[#e5a916] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                        {member.roleBadge}
                      </span>
                      <h4 className="text-base font-extrabold text-[#0b2545]">
                        {member.name}
                      </h4>
                      <p className="text-xs text-slate-600">{member.designation}</p>
                    </div>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => setEditingMember(member)}
                        className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-bold text-[#0b2545] hover:bg-[#f8fafc]"
                      >
                        Edit Bio / Photo
                      </button>
                    )}
                  </div>

                  {isEditing && editingMember ? (
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Portrait Asset Path
                        </label>
                        <input
                          type="text"
                          value={editingMember.photoPath}
                          onChange={(e) =>
                            setEditingMember({
                              ...editingMember,
                              photoPath: e.target.value,
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-md border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Designation
                        </label>
                        <input
                          type="text"
                          value={editingMember.designation}
                          onChange={(e) =>
                            setEditingMember({
                              ...editingMember,
                              designation: e.target.value,
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-md border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Bio
                        </label>
                        <textarea
                          rows={2}
                          value={editingMember.bio}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, bio: e.target.value })
                          }
                          className="w-full px-3 py-1.5 rounded-md border border-slate-300 text-xs"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await updateCommitteeMember(editingMember);
                            setEditingMember(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0b2545] text-[#e5a916] text-xs font-bold"
                        >
                          <Save className="w-3.5 h-3.5" />
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingMember(null)}
                          className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold text-slate-600"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                      <p>{member.bio}</p>
                      <p className="text-[11px] text-slate-400 font-mono">
                        Photo: {member.photoPath}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
