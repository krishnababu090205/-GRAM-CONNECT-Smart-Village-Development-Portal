import { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Edit3,
  FolderKanban,
  IndianRupee,
  Info,
  Lock,
  LogOut,
  MessageSquareWarning,
  PlusCircle,
  ShieldCheck,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPLAINT_STATUSES, PROJECT_CATEGORIES, PROJECT_STATUSES } from '../data/sampleData';
import { api } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';
import { CategoryProgressChart, StatusDonutChart } from '../components/ProgressCharts';
import { CircularProgress, ProgressBar } from '../components/ProgressVisuals';
import SampleNoticeBanner from '../components/SampleNoticeBanner';
import StatCard from '../components/StatCard';

const emptyProjectForm = {
  nameEn: '',
  nameTe: '',
  category: 'Digital Village',
  descriptionEn: '',
  descriptionTe: '',
  budget: 500000,
  startDate: '2026-12-01',
  completionDate: '2027-06-30',
  status: 'Planned',
  progress: 0,
  locationEn: '',
  locationTe: '',
};

export default function AdminDashboardPage() {
  const { t, pick } = useLanguage();

  const [token, setToken] = useState(() => api.getToken());
  const [loginForm, setLoginForm] = useState({
    email: 'admin@asrsmartvillage.example',
    password: 'Admin@123',
  });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [feedback, setFeedback] = useState('');

  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [projectForm, setProjectForm] = useState(emptyProjectForm);

  const [village, setVillage] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [activities, setActivities] = useState([]);
  const [annForm, setAnnForm] = useState({
    titleEn: '',
    titleTe: '',
    descEn: '',
    descTe: '',
    categoryEn: 'Community Notice',
    categoryTe: 'గ్రామ ప్రకటన',
    date: new Date().toISOString().slice(0, 10),
  });

  const [complaints, setComplaints] = useState([]);
  const [complaintEdits, setComplaintEdits] = useState({});

  const loadAll = async () => {
    const [projRes, vilRes, annRes, cmpRes, actRes] = await Promise.all([
      api.getProjects(),
      api.getVillageInfo(),
      api.getAnnouncements(),
      api.getComplaints(),
      api.getRecentActivities(),
    ]);
    setProjects(projRes.data || []);
    setVillage(vilRes);
    setAnnouncements(annRes || []);
    setComplaints(cmpRes || []);
    setActivities(actRes || []);
    const map = {};
    (cmpRes || []).forEach((c) => {
      map[c._id] = { status: c.status, adminRemarks: c.adminRemarks || '' };
    });
    setComplaintEdits(map);
  };

  useEffect(() => {
    loadAll();
    const syncAuth = () => setToken(api.getToken());
    window.addEventListener('gc-auth-changed', syncAuth);
    return () => window.removeEventListener('gc-auth-changed', syncAuth);
  }, []);

  const showToast = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await api.login(loginForm.email, loginForm.password);
      setToken(res.token);
      showToast('Admin controls unlocked.');
    } catch (err) {
      setLoginError(err.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    api.logout();
    setToken(null);
    setActiveTab('overview');
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: { en: projectForm.nameEn, te: projectForm.nameTe || projectForm.nameEn },
      category: projectForm.category,
      description: {
        en: projectForm.descriptionEn,
        te: projectForm.descriptionTe || projectForm.descriptionEn,
      },
      budget: Number(projectForm.budget),
      startDate: projectForm.startDate,
      completionDate: projectForm.completionDate,
      status: projectForm.status,
      progress: Number(projectForm.progress),
      location: {
        en: projectForm.locationEn || 'ASR District Village',
        te: projectForm.locationTe || projectForm.locationEn || 'ASR జిల్లా గ్రామం',
      },
    };

    if (editingId) {
      await api.updateProject(editingId, payload);
      showToast('Project updated.');
    } else {
      await api.createProject(payload);
      showToast('New project added.');
    }
    setEditingId(null);
    setProjectForm(emptyProjectForm);
    loadAll();
  };

  const startEditProject = (p) => {
    setEditingId(p._id);
    setProjectForm({
      nameEn: p.name?.en || '',
      nameTe: p.name?.te || '',
      category: p.category || 'Digital Village',
      descriptionEn: p.description?.en || '',
      descriptionTe: p.description?.te || '',
      budget: p.budget || 0,
      startDate: p.startDate || '',
      completionDate: p.completionDate || '',
      status: p.status || 'Planned',
      progress: p.progress || 0,
      locationEn: p.location?.en || '',
      locationTe: p.location?.te || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickProgress = async (project, nextProgress) => {
    const nextStatus =
      Number(nextProgress) === 100
        ? 'Completed'
        : Number(nextProgress) > 0 && project.status === 'Planned'
          ? 'In Progress'
          : project.status;
    await api.updateProject(project._id, {
      ...project,
      progress: Number(nextProgress),
      status: nextStatus,
    });
    loadAll();
    showToast('Project progress updated.');
  };

  const handleDeleteProject = async (id) => {
    await api.deleteProject(id);
    loadAll();
    showToast('Project deleted.');
  };

  const handleSaveVillage = async (e) => {
    e.preventDefault();
    if (!village) return;
    await api.updateVillageInfo(village);
    showToast('Village profile saved.');
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    await api.createAnnouncement({
      title: { en: annForm.titleEn, te: annForm.titleTe || annForm.titleEn },
      description: { en: annForm.descEn, te: annForm.descTe || annForm.descEn },
      category: { en: annForm.categoryEn, te: annForm.categoryTe },
      date: annForm.date,
    });
    setAnnForm({
      titleEn: '',
      titleTe: '',
      descEn: '',
      descTe: '',
      categoryEn: 'Community Notice',
      categoryTe: 'గ్రామ ప్రకటన',
      date: new Date().toISOString().slice(0, 10),
    });
    loadAll();
    showToast('Announcement published.');
  };

  const handleDeleteAnnouncement = async (id) => {
    await api.deleteAnnouncement(id);
    loadAll();
    showToast('Announcement removed.');
  };

  const handleUpdateComplaint = async (id) => {
    const edit = complaintEdits[id];
    if (!edit) return;
    await api.updateComplaint(id, edit);
    loadAll();
    showToast('Complaint status updated.');
  };

  const totalBudget = projects.reduce((sum, p) => sum + Number(p.budget || 0), 0);
  const avgProgress = projects.length
    ? Math.round(projects.reduce((sum, p) => sum + Number(p.progress || 0), 0) / projects.length)
    : 0;
  const openGrievances = complaints.filter((c) => c.status !== 'Resolved').length;

  const sidebarItems = [
    { key: 'overview', label: t.dashboard.sidebar.overview, icon: BarChart3 },
    { key: 'projects', label: t.dashboard.sidebar.projects, icon: FolderKanban, count: projects.length },
    { key: 'village', label: t.dashboard.sidebar.village, icon: Info },
    { key: 'complaints', label: t.dashboard.sidebar.complaints, icon: MessageSquareWarning, count: complaints.length },
  ];

  const getStatusBadge = (status) => {
    if (status === 'Completed') return 'badge-emerald';
    if (status === 'In Progress') return 'badge-forest';
    if (status === 'On Hold') return 'badge-red';
    return 'badge-amber';
  };

  const renderAdminGate = () => (
    <div className="card card-xl" style={{ maxWidth: '480px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <div className="icon-box icon-emerald">
          <Lock size={20} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.18rem', color: 'var(--forest-950)' }}>{t.dashboard.loginTitle}</h2>
          <span style={{ fontSize: '0.82rem', color: 'var(--ink-500)' }}>Demo authentication for edit actions</span>
        </div>
      </div>

      {loginError && (
        <div className="alert alert-error">
          <AlertCircle size={18} />
          <span>{loginError}</span>
        </div>
      )}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label className="form-label" htmlFor="adm-email">{t.login.email}</label>
          <input
            id="adm-email"
            type="text"
            required
            className="form-control"
            value={loginForm.email}
            onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="adm-pass">{t.dashboard.password}</label>
          <input
            id="adm-pass"
            type="password"
            required
            className="form-control"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          <ShieldCheck size={16} />
          {t.dashboard.signIn}
        </button>
      </form>

      <div
        style={{
          marginTop: '1rem',
          padding: '0.85rem',
          background: 'var(--emerald-50)',
          border: '1px solid var(--emerald-200)',
          borderRadius: '12px',
          fontSize: '0.82rem',
          color: 'var(--ink-700)',
        }}
      >
        <strong>{t.dashboard.demoCreds}:</strong>
        <div>Name: <code>srinu</code> • Password: <code>srinu @123</code></div>
        <div>Email: <code>admin@asrsmartvillage.example</code> • Password: <code>Admin@123</code></div>
      </div>
    </div>
  );

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1>{t.dashboard.title}</h1>
            <p>{t.dashboard.subtitle}</p>
          </div>
          {token && (
            <button type="button" className="btn btn-white btn-sm" onClick={handleLogout}>
              <LogOut size={15} />
              {t.dashboard.logout}
            </button>
          )}
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        {feedback && (
          <div className="alert alert-success">
            <CheckCircle2 size={18} />
            <span>{feedback}</span>
          </div>
        )}

        <div className="dashboard-shell">
          {/* Modern SaaS Sidebar Navigation */}
          <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
            <div style={{ marginBottom: '1.1rem', paddingBottom: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--emerald-400)', fontWeight: 700 }}>
                GRAM CONNECT OS
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, marginTop: '0.2rem' }}>
                Village Command
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.35rem' }}>
              {sidebarItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`sidebar-nav-btn ${activeTab === item.key ? 'active' : ''}`}
                    onClick={() => setActiveTab(item.key)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                      <IconComp size={17} />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.16)',
                        }}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                padding: '0.95rem',
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(167,243,208,0.16)',
                fontSize: '0.78rem',
                color: 'rgba(236,253,245,0.85)',
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: '0.25rem', color: 'var(--emerald-400)' }}>
                {token ? '● Admin Unlocked' : '○ View-Only Analytics'}
              </div>
              <span>
                {token
                  ? 'You can create, update, and manage demo records.'
                  : 'Switch to Manage tabs to unlock admin controls.'}
              </span>
            </div>
          </aside>

          {/* Main Dashboard Workspace */}
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {/* TAB: OVERVIEW & CHARTS */}
            {activeTab === 'overview' && (
              <>
                <div className="grid-4">
                  <StatCard
                    label={t.dashboard.overviewStats.totalProjects}
                    value={<AnimatedCounter target={projects.length} />}
                    note="7 Sectors (Demo)"
                    icon={FolderKanban}
                    tone="emerald"
                  />
                  <StatCard
                    label={t.dashboard.overviewStats.avgProgress}
                    value={<AnimatedCounter target={avgProgress} suffix="%" />}
                    note="Weighted Demo Avg"
                    icon={TrendingUp}
                    tone="forest"
                  />
                  <StatCard
                    label={t.dashboard.overviewStats.totalBudget}
                    value={`₹${(totalBudget / 100000).toFixed(1)}L`}
                    note="Illustrative Budget"
                    icon={IndianRupee}
                    tone="emerald"
                  />
                  <StatCard
                    label={t.dashboard.overviewStats.openGrievances}
                    value={<AnimatedCounter target={openGrievances} />}
                    note={`${complaints.length} Total Logged`}
                    icon={MessageSquareWarning}
                    tone="amber"
                  />
                </div>

                <div className="grid-2">
                  <CategoryProgressChart projects={projects} />
                  <StatusDonutChart projects={projects} />
                </div>

                <div className="grid-2" style={{ alignItems: 'start' }}>
                  {/* Recent Activities Feed */}
                  <div className="card card-xl">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--forest-950)', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <Activity size={18} color="#059669" />
                        {t.dashboard.recentActivity}
                      </h3>
                      <span className="badge badge-emerald">Demo Feed</span>
                    </div>

                    <div style={{ display: 'grid', gap: '0.85rem' }}>
                      {activities.map((act) => (
                        <div
                          key={act.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            gap: '0.75rem',
                            padding: '0.8rem',
                            borderRadius: '14px',
                            background: 'var(--surface-50)',
                            border: '1px solid var(--border-200)',
                          }}
                        >
                          <div>
                            <span className="badge badge-emerald" style={{ marginBottom: '0.35rem' }}>
                              {act.badge}
                            </span>
                            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--forest-950)' }}>
                              {pick(act.title)}
                            </div>
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--ink-500)', whiteSpace: 'nowrap' }}>
                            {act.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Development Status Indicators */}
                  <div className="card card-xl">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--forest-950)' }}>
                        {t.dashboard.statusIndicators}
                      </h3>
                      <CircularProgress value={avgProgress} size={54} stroke={5} />
                    </div>

                    <div style={{ display: 'grid', gap: '0.9rem' }}>
                      {projects.slice(0, 5).map((p) => (
                        <div key={p._id}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--forest-950)' }}>
                              {pick(p.name)}
                            </span>
                            <span className={`badge ${getStatusBadge(p.status)}`}>
                              {t.statuses[p.status] || p.status} • {p.progress}%
                            </span>
                          </div>
                          <ProgressBar value={p.progress} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* TAB: MANAGE PROJECTS */}
            {activeTab === 'projects' &&
              (!token ? (
                renderAdminGate()
              ) : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div className="card card-xl">
                    <h2 style={{ marginTop: 0, color: 'var(--forest-950)' }}>
                      {editingId ? t.dashboard.updateProject : t.dashboard.addProject}
                    </h2>
                    <form onSubmit={handleProjectSubmit}>
                      <div className="grid-2">
                        <div className="form-group">
                          <label className="form-label">Project Name (English)</label>
                          <input
                            required
                            className="form-control"
                            value={projectForm.nameEn}
                            onChange={(e) => setProjectForm({ ...projectForm, nameEn: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Project Name (Telugu - Optional)</label>
                          <input
                            className="form-control"
                            value={projectForm.nameTe}
                            onChange={(e) => setProjectForm({ ...projectForm, nameTe: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid-3">
                        <div className="form-group">
                          <label className="form-label">Category</label>
                          <select
                            className="form-control"
                            value={projectForm.category}
                            onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                          >
                            {PROJECT_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Demo Budget (₹)</label>
                          <input
                            type="number"
                            required
                            min="0"
                            className="form-control"
                            value={projectForm.budget}
                            onChange={(e) => setProjectForm({ ...projectForm, budget: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Status</label>
                          <select
                            className="form-control"
                            value={projectForm.status}
                            onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
                          >
                            {PROJECT_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid-3">
                        <div className="form-group">
                          <label className="form-label">Start Date</label>
                          <input
                            type="date"
                            required
                            className="form-control"
                            value={projectForm.startDate}
                            onChange={(e) => setProjectForm({ ...projectForm, startDate: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Completion Date</label>
                          <input
                            type="date"
                            required
                            className="form-control"
                            value={projectForm.completionDate}
                            onChange={(e) => setProjectForm({ ...projectForm, completionDate: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Progress ({projectForm.progress}%)</label>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            className="form-control"
                            value={projectForm.progress}
                            onChange={(e) => setProjectForm({ ...projectForm, progress: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid-2">
                        <div className="form-group">
                          <label className="form-label">Description (English)</label>
                          <textarea
                            required
                            rows={2}
                            className="form-control"
                            value={projectForm.descriptionEn}
                            onChange={(e) => setProjectForm({ ...projectForm, descriptionEn: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Description (Telugu - Optional)</label>
                          <textarea
                            rows={2}
                            className="form-control"
                            value={projectForm.descriptionTe}
                            onChange={(e) => setProjectForm({ ...projectForm, descriptionTe: e.target.value })}
                          />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '0.65rem' }}>
                        <button type="submit" className="btn btn-primary">
                          <PlusCircle size={16} />
                          {editingId ? t.dashboard.updateProject : t.dashboard.addProject}
                        </button>
                        {editingId && (
                          <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => {
                              setEditingId(null);
                              setProjectForm(emptyProjectForm);
                            }}
                          >
                            {t.dashboard.cancelEdit}
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Project</th>
                          <th>Category</th>
                          <th>Status</th>
                          <th>Progress %</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((p) => (
                          <tr key={p._id}>
                            <td>
                              <strong>{pick(p.name)}</strong>
                              <div style={{ fontSize: '0.78rem', color: 'var(--ink-500)' }}>
                                ₹{Number(p.budget || 0).toLocaleString('en-IN')} • {p.startDate} → {p.completionDate}
                              </div>
                            </td>
                            <td>{p.category}</td>
                            <td>
                              <span className={`badge ${getStatusBadge(p.status)}`}>{p.status}</span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input
                                  type="range"
                                  min="0"
                                  max="100"
                                  value={p.progress}
                                  onChange={(e) => handleQuickProgress(p, e.target.value)}
                                />
                                <strong>{p.progress}%</strong>
                              </div>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '0.4rem' }}>
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => startEditProject(p)}
                                  aria-label={`Edit ${pick(p.name)}`}
                                >
                                  <Edit3 size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteProject(p._id)}
                                  aria-label={`Delete ${pick(p.name)}`}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

            {/* TAB: VILLAGE INFO & ANNOUNCEMENTS */}
            {activeTab === 'village' &&
              (!token ? (
                renderAdminGate()
              ) : (
                village && (
                  <div className="grid-2" style={{ alignItems: 'start' }}>
                    <div className="card card-xl">
                      <h2 style={{ marginTop: 0, color: 'var(--forest-950)' }}>Manage Village Profile</h2>
                      <form onSubmit={handleSaveVillage}>
                        <div className="form-group">
                          <label className="form-label">Village Name (EN)</label>
                          <input
                            className="form-control"
                            value={village.villageName?.en || ''}
                            onChange={(e) =>
                              setVillage({ ...village, villageName: { ...village.villageName, en: e.target.value } })
                            }
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Village Name (TE)</label>
                          <input
                            className="form-control"
                            value={village.villageName?.te || ''}
                            onChange={(e) =>
                              setVillage({ ...village, villageName: { ...village.villageName, te: e.target.value } })
                            }
                          />
                        </div>
                        <div className="grid-2">
                          <div className="form-group">
                            <label className="form-label">Households (Demo)</label>
                            <input
                              className="form-control"
                              value={village.populationStats?.households || ''}
                              onChange={(e) =>
                                setVillage({
                                  ...village,
                                  populationStats: { ...village.populationStats, households: e.target.value },
                                })
                              }
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Total Population (Demo)</label>
                            <input
                              className="form-control"
                              value={village.populationStats?.totalPopulation || ''}
                              onChange={(e) =>
                                setVillage({
                                  ...village,
                                  populationStats: { ...village.populationStats, totalPopulation: e.target.value },
                                })
                              }
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Village History (EN)</label>
                          <textarea
                            rows={4}
                            className="form-control"
                            value={village.history?.en || ''}
                            onChange={(e) =>
                              setVillage({ ...village, history: { ...village.history, en: e.target.value } })
                            }
                          />
                        </div>
                        <button type="submit" className="btn btn-primary">
                          {t.dashboard.saveChanges}
                        </button>
                      </form>
                    </div>

                    <div className="card card-xl">
                      <h2 style={{ marginTop: 0, color: 'var(--forest-950)' }}>Publish Announcements</h2>
                      <form onSubmit={handleCreateAnnouncement} style={{ marginBottom: '1.5rem' }}>
                        <div className="form-group">
                          <label className="form-label">Announcement Title (EN)</label>
                          <input
                            required
                            className="form-control"
                            value={annForm.titleEn}
                            onChange={(e) => setAnnForm({ ...annForm, titleEn: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Announcement Details (EN)</label>
                          <textarea
                            required
                            rows={2}
                            className="form-control"
                            value={annForm.descEn}
                            onChange={(e) => setAnnForm({ ...annForm, descEn: e.target.value })}
                          />
                        </div>
                        <div className="grid-2">
                          <div className="form-group">
                            <label className="form-label">Category</label>
                            <input
                              className="form-control"
                              value={annForm.categoryEn}
                              onChange={(e) => setAnnForm({ ...annForm, categoryEn: e.target.value })}
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Date</label>
                            <input
                              type="date"
                              className="form-control"
                              value={annForm.date}
                              onChange={(e) => setAnnForm({ ...annForm, date: e.target.value })}
                            />
                          </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-sm">
                          <PlusCircle size={15} /> Publish Notice
                        </button>
                      </form>

                      <div style={{ display: 'grid', gap: '0.75rem' }}>
                        {announcements.map((a) => (
                          <div
                            key={a._id}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '0.75rem',
                              padding: '0.75rem',
                              borderRadius: '12px',
                              border: '1px solid var(--border-200)',
                            }}
                          >
                            <div>
                              <strong style={{ fontSize: '0.88rem' }}>{pick(a.title)}</strong>
                              <div style={{ fontSize: '0.76rem', color: 'var(--ink-500)' }}>{a.date}</div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteAnnouncement(a._id)}
                              aria-label="Delete announcement"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              ))}

            {/* TAB: COMPLAINTS DESK */}
            {activeTab === 'complaints' &&
              (!token ? (
                renderAdminGate()
              ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {complaints.map((c) => {
                    const edit = complaintEdits[c._id] || {
                      status: c.status,
                      adminRemarks: c.adminRemarks || '',
                    };
                    return (
                      <div key={c._id} className="card card-xl">
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            marginBottom: '0.6rem',
                          }}
                        >
                          <div>
                            <span className="badge badge-emerald" style={{ marginRight: '0.5rem' }}>
                              {c.trackingId}
                            </span>
                            <strong>{c.subject}</strong>
                          </div>
                          <span style={{ fontSize: '0.82rem', color: 'var(--ink-500)' }}>
                            {c.citizenName} • {c.phone} • {c.ward}
                          </span>
                        </div>
                        <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--ink-600)' }}>
                          {c.description}
                        </p>

                        <div className="grid-3" style={{ alignItems: 'end' }}>
                          <div>
                            <label className="form-label">Status</label>
                            <select
                              className="form-control"
                              value={edit.status}
                              onChange={(e) =>
                                setComplaintEdits({
                                  ...complaintEdits,
                                  [c._id]: { ...edit, status: e.target.value },
                                })
                              }
                            >
                              {COMPLAINT_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="form-label">Admin Remarks</label>
                            <input
                              className="form-control"
                              value={edit.adminRemarks}
                              onChange={(e) =>
                                setComplaintEdits({
                                  ...complaintEdits,
                                  [c._id]: { ...edit, adminRemarks: e.target.value },
                                })
                              }
                            />
                          </div>
                          <div>
                            <button
                              type="button"
                              className="btn btn-primary"
                              onClick={() => handleUpdateComplaint(c._id)}
                            >
                              {t.dashboard.saveChanges}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
