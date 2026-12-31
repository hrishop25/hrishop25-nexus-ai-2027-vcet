import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AnnouncementItem,
  CommitteeMember,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_COMMITTEE,
  INITIAL_QUERIES,
  PaperQuery,
} from '../data/conferenceData';

interface PortalContextValue {
  announcements: AnnouncementItem[];
  committee: CommitteeMember[];
  queries: PaperQuery[];
  adminToken: string | null;
  apiOnline: boolean;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => void;
  addAnnouncement: (item: Omit<AnnouncementItem, 'id'>) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  updateCommitteeMember: (member: CommitteeMember) => Promise<void>;
  submitQuery: (
    query: Omit<PaperQuery, 'id' | 'status' | 'createdAt'>
  ) => Promise<{ ok: boolean }>;
  updateQueryStatus: (id: string, status: PaperQuery['status']) => Promise<void>;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const STORAGE_KEYS = {
  ANNOUNCEMENTS: 'nexus_ai_2027_announcements',
  COMMITTEE: 'nexus_ai_2027_committee',
  QUERIES: 'nexus_ai_2027_queries',
  TOKEN: 'nexus_ai_2027_admin_token',
};

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [committee, setCommittee] = useState<CommitteeMember[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMMITTEE);
    return saved ? JSON.parse(saved) : INITIAL_COMMITTEE;
  });

  const [queries, setQueries] = useState<PaperQuery[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.QUERIES);
    return saved ? JSON.parse(saved) : INITIAL_QUERIES;
  });

  const [adminToken, setAdminToken] = useState<string | null>(() =>
    localStorage.getItem(STORAGE_KEYS.TOKEN)
  );
  const [apiOnline, setApiOnline] = useState(false);

  // Probe backend health (works via Vite /api proxy in dev or VITE_API_BASE_URL in prod)
  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then((res) => {
        if (res.ok) setApiOnline(true);
      })
      .catch(() => setApiOnline(false));
  }, []);

  // Load public announcements and committee from backend when online
  useEffect(() => {
    if (!apiOnline) return;
    Promise.all([
      fetch(`${API_BASE}/api/announcements`).then((r) => (r.ok ? r.json() : null)),
      fetch(`${API_BASE}/api/committee`).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([annData, commData]) => {
        if (Array.isArray(annData) && annData.length) setAnnouncements(annData);
        if (Array.isArray(commData) && commData.length) setCommittee(commData);
      })
      .catch(() => {});
  }, [apiOnline]);

  // Load protected queries when admin is authenticated against backend
  useEffect(() => {
    if (!apiOnline || !adminToken) return;
    fetch(`${API_BASE}/api/queries`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((res) => {
        if (res.status === 401) {
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          setAdminToken(null);
          return null;
        }
        return res.ok ? res.json() : null;
      })
      .then((data) => {
        if (Array.isArray(data)) setQueries(data);
      })
      .catch(() => {});
  }, [apiOnline, adminToken]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMMITTEE, JSON.stringify(committee));
  }, [committee]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.QUERIES, JSON.stringify(queries));
  }, [queries]);

  const loginAdmin = async (email: string, password: string) => {
    if (apiOnline) {
      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data.message || 'Invalid credentials' };
        localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
        setAdminToken(data.token);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach authentication server' };
      }
    }

    // Local/static preview fallback when backend is not running
    if (email === 'admin@vcet.edu.in' && password === 'ChangeMe@Nexus2027') {
      const demoJwt = `local-jwt.${btoa(JSON.stringify({ email, role: 'admin', exp: Date.now() + 86400000 }))}.sig`;
      localStorage.setItem(STORAGE_KEYS.TOKEN, demoJwt);
      setAdminToken(demoJwt);
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid credentials. Default demo: admin@vcet.edu.in / ChangeMe@Nexus2027',
    };
  };

  const logoutAdmin = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setAdminToken(null);
  };

  const addAnnouncement = async (item: Omit<AnnouncementItem, 'id'>) => {
    const newItem: AnnouncementItem = { ...item, id: `ann-${Date.now()}` };
    if (apiOnline && adminToken) {
      try {
        const res = await fetch(`${API_BASE}/api/announcements`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(newItem),
        });
        if (res.ok) {
          const saved = await res.json();
          setAnnouncements((prev) => [saved, ...prev]);
          return;
        }
      } catch {
        // fallback below
      }
    }
    setAnnouncements((prev) => [newItem, ...prev]);
  };

  const deleteAnnouncement = async (id: string) => {
    if (apiOnline && adminToken) {
      await fetch(`${API_BASE}/api/announcements/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      }).catch(() => {});
    }
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  const updateCommitteeMember = async (member: CommitteeMember) => {
    if (apiOnline && adminToken) {
      await fetch(`${API_BASE}/api/committee/${member.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(member),
      }).catch(() => {});
    }
    setCommittee((prev) => prev.map((m) => (m.id === member.id ? member : m)));
  };

  const submitQuery = async (query: Omit<PaperQuery, 'id' | 'status' | 'createdAt'>) => {
    const newQuery: PaperQuery = {
      ...query,
      id: `qry-${Date.now()}`,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    if (apiOnline) {
      try {
        const res = await fetch(`${API_BASE}/api/queries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newQuery),
        });
        if (res.ok) {
          const saved = await res.json();
          setQueries((prev) => [saved, ...prev]);
          return { ok: true };
        }
      } catch {
        // fallback below
      }
    }
    setQueries((prev) => [newQuery, ...prev]);
    return { ok: true };
  };

  const updateQueryStatus = async (id: string, status: PaperQuery['status']) => {
    if (apiOnline && adminToken) {
      await fetch(`${API_BASE}/api/queries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      }).catch(() => {});
    }
    setQueries((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  };

  return (
    <PortalContext.Provider
      value={{
        announcements,
        committee,
        queries,
        adminToken,
        apiOnline,
        loginAdmin,
        logoutAdmin,
        addAnnouncement,
        deleteAnnouncement,
        updateCommitteeMember,
        submitQuery,
        updateQueryStatus,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export const usePortal = () => {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
};
