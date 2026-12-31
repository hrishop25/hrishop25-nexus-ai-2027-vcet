import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

dotenv.config();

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

// Optional MongoDB connection with graceful in-memory fallback
let useMongo = false;
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      useMongo = true;
      console.log('Connected to MongoDB');
    })
    .catch((err) => {
      console.warn('MongoDB unavailable, using in-memory store:', err.message);
    });
}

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
  announcements: [],
  committee: [],
  queries: [],
};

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

app.listen(PORT, () => {
  console.log(`NEXUS-AI 2027 API listening on http://localhost:${PORT}`);
});
