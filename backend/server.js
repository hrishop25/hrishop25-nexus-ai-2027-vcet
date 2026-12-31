import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'nexus-ai-2027-dev-secret';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@vcet.edu.in';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ChangeMe@Nexus2027';

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
  })
);
app.use(express.json());

const SEED_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Call for Papers Open — NEXUS-AI 2027 across 9 Interdisciplinary Tracks',
    tag: 'NEW',
    date: 'Updated Dec 2026',
    summary:
      'Researchers, faculty, students, and industry practitioners are invited to submit original manuscripts before 31 January 2027.',
    link: '#tracks',
  },
  {
    id: 'ann-2',
    title: 'Organised under VIDYASTRA 2027, the TechFest of VCET (Hybrid Mode)',
    tag: 'VIDYASTRA',
    date: '20 March 2027',
    summary:
      'Participate in person at VCET Campus, Vasai Road (W) or join virtually via our hybrid conference tracks.',
    link: '#about',
  },
  {
    id: 'ann-3',
    title: 'Scopus-Indexed Proceedings Consideration for Selected Peer-Reviewed Papers',
    tag: 'PUBLICATION',
    date: '2027 Proceedings',
    summary:
      'Selected peer-reviewed papers will be considered for publication in Scopus-indexed proceedings/book series. Publication partner details will be announced on confirmation.',
    link: '#publication',
  },
  {
    id: 'ann-4',
    title: 'Paper Submission Deadline: 31 January 2027 (Tentative)',
    tag: 'DEADLINE',
    date: '31 Jan 2027',
    summary:
      'Notification of Acceptance on 20 February 2027; Registration & Camera-Ready Submission by 28 February 2027.',
    link: '#dates',
  },
];

const SEED_COMMITTEE = [
  {
    id: 'vikas-vartak',
    name: 'Shri. Vikas Vartak',
    roleBadge: 'Chief Patron',
    designation: 'President, Vidyavardhini.',
    photoPath: '/assets/committee/vikas-vartak.jpg',
    bio: 'Providing visionary institutional leadership and guiding Vidyavardhini Trust’s mission of accessible, high-quality technical education.',
  },
  {
    id: 'shantaram-jadhav',
    name: 'Shri. Shantaram Jadhav',
    roleBadge: 'Patron',
    designation: 'Vice President, Vidyavardhini.',
    photoPath: '/assets/committee/shantaram-jadhav.jpg',
    bio: 'Supporting academic excellence, research infrastructure, and industry-academia initiatives across Vidyavardhini institutions.',
  },
  {
    id: 'pandurang-naik',
    name: 'Shri. Pandurang Naik',
    roleBadge: 'Patron',
    designation: 'Vice President, Vidyavardhini.',
    photoPath: '/assets/committee/pandurang-naik.jpg',
    bio: 'Championing student innovation, community development, and institutional growth at Vidyavardhini.',
  },
  {
    id: 'pd-kodolikar',
    name: 'Shri. P. D. Kodolikar',
    roleBadge: 'Patron',
    designation: 'Vice President, Vidyavardhini.',
    photoPath: '/assets/committee/pd-kodolikar.jpg',
    bio: 'Advancing governance, academic quality assurance, and strategic partnerships for VCET.',
  },
  {
    id: 'bhausaheb-mohol',
    name: 'Shri. Bhausaheb Mohol',
    roleBadge: 'Patron',
    designation: 'Secretary, Vidyavardhini.',
    photoPath: '/assets/committee/bhausaheb-mohol.jpg',
    bio: 'Overseeing institutional administration, campus development, and national-level academic events.',
  },
  {
    id: 'hasmukhbhai-shah',
    name: 'Shri. Hasmukhbhai Shah',
    roleBadge: 'Patron',
    designation: 'Treasurer, Vidyavardhini.',
    photoPath: '/assets/committee/hasmukhbhai-shah.jpg',
    bio: 'Stewarding sustainable institutional resources and research grant initiatives at Vidyavardhini.',
  },
  {
    id: 'rakesh-himte',
    name: 'Dr. Rakesh Himte',
    roleBadge: 'General Chair',
    designation: 'Principal, VCET.',
    photoPath: '/assets/committee/rakesh-himte.jpg',
    bio: 'Leading VCET’s autonomous academic vision, interdisciplinary research culture, and NEXUS-AI 2027 under VIDYASTRA 2027.',
  },
];

const SEED_QUERIES = [
  {
    id: 'qry-101',
    name: 'Dr. Ananya Deshmukh',
    email: 'ananya.deshmukh@example.edu',
    affiliation: 'University of Mumbai',
    category: 'Paper Submission',
    track: 'Artificial Intelligence and Data Science',
    message: 'Is LaTeX template mandatory for initial review submission before 31 January 2027?',
    status: 'Reviewed',
    createdAt: '2026-12-28T10:30:00.000Z',
  },
];

const announcementSchema = new mongoose.Schema({
  id: String,
  title: String,
  tag: String,
  date: String,
  summary: String,
  link: String,
});

const committeeSchema = new mongoose.Schema({
  id: String,
  name: String,
  roleBadge: String,
  designation: String,
  photoPath: String,
  bio: String,
});

const querySchema = new mongoose.Schema({
  id: String,
  name: String,
  email: String,
  affiliation: String,
  category: String,
  track: String,
  message: String,
  status: { type: String, default: 'Open' },
  createdAt: { type: String, default: () => new Date().toISOString() },
});

const AnnouncementModel = mongoose.model('Announcement', announcementSchema);
const CommitteeModel = mongoose.model('CommitteeMember', committeeSchema);
const QueryModel = mongoose.model('PaperQuery', querySchema);

const memoryStore = {
  announcements: [...SEED_ANNOUNCEMENTS],
  committee: [...SEED_COMMITTEE],
  queries: [...SEED_QUERIES],
};

let useMongo = false;
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(async () => {
      useMongo = true;
      console.log('Connected to MongoDB');
      if ((await AnnouncementModel.countDocuments()) === 0) {
        await AnnouncementModel.insertMany(SEED_ANNOUNCEMENTS);
      }
      if ((await CommitteeModel.countDocuments()) === 0) {
        await CommitteeModel.insertMany(SEED_COMMITTEE);
      }
      if ((await QueryModel.countDocuments()) === 0) {
        await QueryModel.insertMany(SEED_QUERIES);
      }
    })
    .catch((err) => {
      console.warn('MongoDB unavailable, using in-memory store:', err.message);
    });
}

const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ message: 'Missing authorization token' });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'nexus-ai-2027-vcet-api', mongo: useMongo });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ email, role: 'admin' }, JWT_SECRET, { expiresIn: '12h' });
    return res.json({ token, email });
  }
  return res.status(401).json({ message: 'Invalid email or password' });
});

app.get('/api/announcements', async (_req, res) => {
  if (useMongo) {
    const items = await AnnouncementModel.find().lean();
    return res.json(items);
  }
  return res.json(memoryStore.announcements);
});

app.post('/api/announcements', requireAuth, async (req, res) => {
  const payload = { ...req.body, id: req.body.id || `ann-${Date.now()}` };
  if (useMongo) {
    const created = await AnnouncementModel.create(payload);
    return res.status(201).json(created);
  }
  memoryStore.announcements.unshift(payload);
  return res.status(201).json(payload);
});

app.delete('/api/announcements/:id', requireAuth, async (req, res) => {
  if (useMongo) {
    await AnnouncementModel.deleteOne({ id: req.params.id });
  } else {
    memoryStore.announcements = memoryStore.announcements.filter((a) => a.id !== req.params.id);
  }
  return res.json({ ok: true });
});

app.get('/api/committee', async (_req, res) => {
  if (useMongo) {
    const members = await CommitteeModel.find().lean();
    return res.json(members);
  }
  return res.json(memoryStore.committee);
});

app.put('/api/committee/:id', requireAuth, async (req, res) => {
  if (useMongo) {
    const updated = await CommitteeModel.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, upsert: true }
    );
    return res.json(updated);
  }
  const idx = memoryStore.committee.findIndex((m) => m.id === req.params.id);
  if (idx >= 0) memoryStore.committee[idx] = { ...memoryStore.committee[idx], ...req.body };
  else memoryStore.committee.push({ ...req.body, id: req.params.id });
  return res.json(req.body);
});

app.get('/api/queries', requireAuth, async (_req, res) => {
  if (useMongo) {
    const list = await QueryModel.find().sort({ createdAt: -1 }).lean();
    return res.json(list);
  }
  return res.json(memoryStore.queries);
});

app.post('/api/queries', async (req, res) => {
  const payload = {
    ...req.body,
    id: req.body.id || `qry-${Date.now()}`,
    status: 'Open',
    createdAt: new Date().toISOString(),
  };
  if (useMongo) {
    const created = await QueryModel.create(payload);
    return res.status(201).json(created);
  }
  memoryStore.queries.unshift(payload);
  return res.status(201).json(payload);
});

app.patch('/api/queries/:id', requireAuth, async (req, res) => {
  if (useMongo) {
    const updated = await QueryModel.findOneAndUpdate(
      { id: req.params.id },
      { status: req.body.status },
      { new: true }
    );
    return res.json(updated);
  }
  memoryStore.queries = memoryStore.queries.map((q) =>
    q.id === req.params.id ? { ...q, status: req.body.status } : q
  );
  return res.json({ ok: true });
});

// Optional single-server static frontend hosting when frontend/dist is built
const frontendDist = path.resolve(__dirname, '../frontend/dist');
if (process.env.SERVE_FRONTEND === 'true' && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`NEXUS-AI 2027 API listening on http://localhost:${PORT}`);
});
