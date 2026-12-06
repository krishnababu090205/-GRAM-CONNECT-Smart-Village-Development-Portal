import {
  sampleAnnouncements,
  sampleCommunityFeedback,
  sampleComplaints,
  sampleProjects,
  sampleRecentActivities,
  sampleSchemes,
  sampleVillageInfo,
  sampleYouthPrograms,
} from '../data/sampleData';

const STORAGE_KEYS = {
  projects: 'gc_demo_projects_v2',
  village: 'gc_demo_village_v2',
  announcements: 'gc_demo_announcements_v2',
  complaints: 'gc_demo_complaints_v2',
  feedback: 'gc_demo_feedback_v2',
  pledges: 'gc_demo_pledges_v2',
  users: 'gc_demo_users_v2',
  currentUser: 'gc_current_user_v2',
  token: 'gc_admin_token_v2',
};

function notifyAuthChange() {
  window.dispatchEvent(new Event('gc-auth-changed'));
}

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export const api = {
  async login(identifier, password) {
    const normalized = identifier.trim().toLowerCase();

    if (
      normalized === 'srinu' &&
      (password === 'srinu @123' || password === 'srinu@123')
    ) {
      const demoToken = 'demo-local-admin-token';
      const user = {
        name: 'Srinu',
        email: 'srinu',
        role: 'admin',
        ward: 'ASR District Portal',
      };
      localStorage.setItem(STORAGE_KEYS.token, demoToken);
      writeLocal(STORAGE_KEYS.currentUser, user);
      notifyAuthChange();
      return { token: demoToken, user };
    }

    if (normalized === 'admin@asrsmartvillage.example' && password === 'Admin@123') {
      const demoToken = 'demo-local-admin-token';
      const user = { name: 'GRAM CONNECT Admin', email: normalized, role: 'admin', ward: 'Gram Sachivalayam' };
      localStorage.setItem(STORAGE_KEYS.token, demoToken);
      writeLocal(STORAGE_KEYS.currentUser, user);
      notifyAuthChange();
      return { token: demoToken, user };
    }

    if (normalized === 'villager@gramconnect.example' && password === 'Village@123') {
      const user = { name: 'Srinivas Korra (Demo)', email: normalized, role: 'villager', ward: 'Ward 2 – Kotha Veedhi' };
      localStorage.removeItem(STORAGE_KEYS.token);
      writeLocal(STORAGE_KEYS.currentUser, user);
      notifyAuthChange();
      return { token: 'demo-villager-session', user };
    }

    const customUsers = readLocal(STORAGE_KEYS.users, []);
    const matched = customUsers.find(
      (u) =>
        (u.email.toLowerCase() === normalized || u.name.trim().toLowerCase() === normalized) &&
        u.password === password
    );
    if (matched) {
      const user = { name: matched.name, email: matched.email, role: matched.role || 'villager', ward: matched.ward || 'ASR Village' };
      if (user.role === 'admin') {
        localStorage.setItem(STORAGE_KEYS.token, 'demo-local-admin-token');
      } else {
        localStorage.removeItem(STORAGE_KEYS.token);
      }
      writeLocal(STORAGE_KEYS.currentUser, user);
      notifyAuthChange();
      return { token: 'demo-user-session', user };
    }

    throw new Error('Invalid credentials. Try name: srinu and password: srinu @123.');
  },

  async register({ name, email, password, ward }) {
    const normalized = email.trim().toLowerCase();
    const customUsers = readLocal(STORAGE_KEYS.users, []);
    if (
      normalized === 'admin@asrsmartvillage.example' ||
      normalized === 'villager@gramconnect.example' ||
      customUsers.some((u) => u.email.toLowerCase() === normalized)
    ) {
      throw new Error('An account with this email already exists in demo storage.');
    }

    const newRecord = {
      name: name.trim(),
      email: normalized,
      password,
      ward: ward?.trim() || 'Ward 1 – Model Village',
      role: 'villager',
    };
    writeLocal(STORAGE_KEYS.users, [newRecord, ...customUsers]);

    const publicUser = { name: newRecord.name, email: newRecord.email, role: 'villager', ward: newRecord.ward };
    localStorage.removeItem(STORAGE_KEYS.token);
    writeLocal(STORAGE_KEYS.currentUser, publicUser);
    notifyAuthChange();
    return { token: 'demo-user-session', user: publicUser };
  },

  getCurrentUser() {
    return readLocal(STORAGE_KEYS.currentUser, null);
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.currentUser);
    notifyAuthChange();
  },

  getToken() {
    return localStorage.getItem(STORAGE_KEYS.token);
  },

  async getProjects() {
    return { data: readLocal(STORAGE_KEYS.projects, sampleProjects), source: 'demo' };
  },

  async createProject(payload) {
    const list = readLocal(STORAGE_KEYS.projects, sampleProjects);
    const created = { ...payload, _id: `proj-${Date.now()}` };
    writeLocal(STORAGE_KEYS.projects, [created, ...list]);
    return created;
  },

  async updateProject(id, payload) {
    const list = readLocal(STORAGE_KEYS.projects, sampleProjects);
    const updated = list.map((p) => (p._id === id ? { ...p, ...payload } : p));
    writeLocal(STORAGE_KEYS.projects, updated);
    return updated.find((p) => p._id === id);
  },

  async deleteProject(id) {
    const list = readLocal(STORAGE_KEYS.projects, sampleProjects);
    writeLocal(
      STORAGE_KEYS.projects,
      list.filter((p) => p._id !== id)
    );
    return { deleted: true };
  },

  async getVillageInfo() {
    return readLocal(STORAGE_KEYS.village, sampleVillageInfo);
  },

  async updateVillageInfo(payload) {
    const current = readLocal(STORAGE_KEYS.village, sampleVillageInfo);
    const next = { ...current, ...payload };
    writeLocal(STORAGE_KEYS.village, next);
    return next;
  },

  async getAnnouncements() {
    return readLocal(STORAGE_KEYS.announcements, sampleAnnouncements);
  },

  async createAnnouncement(payload) {
    const list = readLocal(STORAGE_KEYS.announcements, sampleAnnouncements);
    const created = { ...payload, _id: `ann-${Date.now()}` };
    writeLocal(STORAGE_KEYS.announcements, [created, ...list]);
    return created;
  },

  async deleteAnnouncement(id) {
    const list = readLocal(STORAGE_KEYS.announcements, sampleAnnouncements);
    writeLocal(
      STORAGE_KEYS.announcements,
      list.filter((a) => a._id !== id)
    );
    return { deleted: true };
  },

  async getYouthPrograms() {
    return sampleYouthPrograms;
  },

  async getSchemes() {
    return sampleSchemes;
  },

  async getComplaints() {
    return readLocal(STORAGE_KEYS.complaints, sampleComplaints);
  },

  async submitComplaint(payload) {
    const list = readLocal(STORAGE_KEYS.complaints, sampleComplaints);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const created = {
      ...payload,
      _id: `cmp-${Date.now()}`,
      trackingId: `ASR-2026-${randomNum}`,
      status: 'Submitted',
      adminRemarks: 'Registered in demo queue. Awaiting review.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.complaints, [created, ...list]);
    return created;
  },

  async trackComplaint(trackingId) {
    const list = readLocal(STORAGE_KEYS.complaints, sampleComplaints);
    const found = list.find(
      (c) => c.trackingId.toLowerCase() === trackingId.trim().toLowerCase()
    );
    if (!found) {
      const notFoundErr = new Error('Complaint not found');
      notFoundErr.status = 404;
      throw notFoundErr;
    }
    return found;
  },

  async updateComplaint(id, payload) {
    const list = readLocal(STORAGE_KEYS.complaints, sampleComplaints);
    const updated = list.map((c) =>
      c._id === id ? { ...c, ...payload, updatedAt: new Date().toISOString() } : c
    );
    writeLocal(STORAGE_KEYS.complaints, updated);
    return updated.find((c) => c._id === id);
  },

  async getCommunityFeedback() {
    return readLocal(STORAGE_KEYS.feedback, sampleCommunityFeedback);
  },

  async submitCommunityFeedback(payload) {
    const list = readLocal(STORAGE_KEYS.feedback, sampleCommunityFeedback);
    const created = {
      _id: `fb-${Date.now()}`,
      name: payload.name,
      role: { en: payload.role, te: payload.role },
      rating: Number(payload.rating || 5),
      topic: { en: payload.topic, te: payload.topic },
      message: { en: payload.message, te: payload.message },
      date: new Date().toISOString().slice(0, 10),
    };
    writeLocal(STORAGE_KEYS.feedback, [created, ...list]);
    return created;
  },

  async submitMissionPledge(payload) {
    const list = readLocal(STORAGE_KEYS.pledges, []);
    const created = { ...payload, id: `plg-${Date.now()}`, createdAt: new Date().toISOString() };
    writeLocal(STORAGE_KEYS.pledges, [created, ...list]);
    return created;
  },

  async getRecentActivities() {
    return sampleRecentActivities;
  },
};
