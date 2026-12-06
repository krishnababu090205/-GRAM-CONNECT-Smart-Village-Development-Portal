import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Cpu,
  Droplets,
  GraduationCap,
  Search,
  Send,
  Sparkles,
  Sprout,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_CATEGORIES, sampleVillageInfo } from '../data/sampleData';
import { api } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';
import EmptyState from '../components/EmptyState';
import MissionModal from '../components/MissionModal';
import ProjectCard from '../components/ProjectCard';
import { CircularProgress } from '../components/ProgressVisuals';
import SampleNoticeBanner from '../components/SampleNoticeBanner';
import { SkeletonGrid } from '../components/SkeletonLoader';
import StatCard from '../components/StatCard';
import VillageMap from '../components/VillageMap';

export default function HomePage() {
  const { t, pick } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [youth, setYouth] = useState([]);
  const [village, setVillage] = useState(sampleVillageInfo);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');
  const [missionOpen, setMissionOpen] = useState(false);

  // Accessible Community Feedback form state
  const [fbForm, setFbForm] = useState({ name: '', role: '', topic: 'Solar Water Grid', message: '', rating: 5 });
  const [fbErrors, setFbErrors] = useState({});
  const [fbSuccess, setFbSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      const [projRes, annRes, youthRes, vilRes, fbRes] = await Promise.all([
        api.getProjects(),
        api.getAnnouncements(),
        api.getYouthPrograms(),
        api.getVillageInfo(),
        api.getCommunityFeedback(),
      ]);
      if (!active) return;
      setProjects(projRes.data || []);
      setAnnouncements(annRes || []);
      setYouth((youthRes || []).slice(0, 3));
      if (vilRes) setVillage(vilRes);
      setFeedbackList(fbRes || []);
      setLoading(false);
    }, 260);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  const avgProgress = projects.length
    ? Math.round(projects.reduce((sum, p) => sum + Number(p.progress || 0), 0) / projects.length)
    : 0;

  const filteredProjects = projects.filter((p) => {
    const matchesCat = selectedCat === 'All' || p.category === selectedCat;
    const hay = `${pick(p.name)} ${pick(p.description)} ${p.category} ${pick(p.location)}`.toLowerCase();
    return matchesCat && hay.includes(search.trim().toLowerCase());
  });

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!fbForm.name.trim()) errs.name = t.validation.required;
    if (!fbForm.role.trim()) errs.role = t.validation.required;
    if (fbForm.message.trim().length < 10) errs.message = t.validation.minChars;
    setFbErrors(errs);
    if (Object.keys(errs).length > 0) return;

    await api.submitCommunityFeedback(fbForm);
    const updated = await api.getCommunityFeedback();
    setFeedbackList(updated || []);
    setFbForm({ name: '', role: '', topic: 'Solar Water Grid', message: '', rating: 5 });
    setFbSuccess(true);
    setTimeout(() => setFbSuccess(false), 3500);
  };

  return (
    <div className="page-transition">
      {/* 2 & 3 & 4. Hero Section with Village Landscape Imagery, Headline & CTAs */}
      <section className="hero-section">
        <img
          src="./images/hero-village.jpg"
          alt="Lush green sustainable Indian village valley in ASR District"
          className="hero-bg-image"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Sprout size={15} />
              <span>{t.home.eyebrow}</span>
            </div>
            <h1 className="hero-title">{t.home.heroTitle}</h1>
            <p className="hero-subtitle">{t.home.heroDesc}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-white">
                {t.home.exploreProjects}
                <ArrowRight size={17} />
              </Link>
              <button type="button" className="btn btn-glass" onClick={() => setMissionOpen(true)}>
                <Sparkles size={16} />
                {t.home.joinMission}
              </button>
            </div>
          </div>

          {/* Selective Glassmorphic Village Impact Card */}
          <div className="hero-glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.12rem', color: '#ffffff' }}>{t.home.snapshotTitle}</h2>
                <span style={{ fontSize: '0.8rem', color: 'var(--emerald-100)' }}>{t.home.snapshotSub}</span>
              </div>
              <span className="badge badge-emerald">Demo Data</span>
            </div>

            <div className="hero-metric-grid">
              <div className="hero-metric-tile">
                <strong>
                  <AnimatedCounter target={projects.length || 8} />
                </strong>
                <span>{t.home.statsLabels.totalProjects}</span>
              </div>
              <div className="hero-metric-tile">
                <strong>
                  <AnimatedCounter target={avgProgress || 62} suffix="%" />
                </strong>
                <span>{t.home.statsLabels.avgProgress}</span>
              </div>
              <div className="hero-metric-tile">
                <strong>
                  <AnimatedCounter target={45} />
                </strong>
                <span>Solar Smart Lights (Demo)</span>
              </div>
              <div className="hero-metric-tile">
                <strong>
                  <AnimatedCounter target={6} suffix="+" />
                </strong>
                <span>{t.home.statsLabels.youthTrained}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Animated Village Statistics */}
      <section className="section">
        <div className="container">
          <SampleNoticeBanner />

          <div className="section-header">
            <div>
              <span className="section-kicker">{t.home.statsKicker}</span>
              <h2 className="section-title">{t.home.statsHeading}</h2>
              <p className="section-subtitle">{t.home.statsSub}</p>
            </div>
            <Link to="/dashboard" className="btn btn-outline btn-sm">
              {t.nav.dashboard} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            <StatCard
              label={t.home.statsLabels.totalProjects}
              value={<AnimatedCounter target={projects.length || 8} />}
              note="7 Core Sectors (Demo)"
              icon={TrendingUp}
              tone="emerald"
            />
            <StatCard
              label={t.home.statsLabels.avgProgress}
              value={<AnimatedCounter target={avgProgress || 62} suffix="%" />}
              note="Tracked Milestones"
              icon={CheckCircle2}
              tone="forest"
            />
            <StatCard
              label={t.home.statsLabels.cleanReach}
              value={<AnimatedCounter target={72} suffix="%" />}
              note="Water & Solar Grid (Demo)"
              icon={Droplets}
              tone="emerald"
            />
            <StatCard
              label={t.home.statsLabels.youthTrained}
              value={<AnimatedCounter target={6} suffix=" Tracks" />}
              note="AI, Solar & FPO Roles"
              icon={GraduationCap}
              tone="amber"
            />
          </div>
        </div>
      </section>

      {/* 6. Featured Development Project Cards (with Search, Filter, Skeletons & Empty State) */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.home.projectsKicker}</span>
              <h2 className="section-title">{t.home.projectsHeading}</h2>
              <p className="section-subtitle">{t.home.projectsSub}</p>
            </div>
            <Link to="/projects" className="btn btn-primary btn-sm">
              {t.home.viewAllProjects} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="filter-bar">
            <div className="chip-group">
              <button
                type="button"
                className={`chip ${selectedCat === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedCat('All')}
              >
                {t.projects.allCategories}
              </button>
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${selectedCat === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  {t.projects.categories[cat] || cat}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: '250px', flex: '0 1 300px' }}>
              <Search
                size={16}
                color="#64748b"
                style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                aria-label={t.projects.searchPlaceholder}
                className="form-control"
                style={{ paddingLeft: '2.35rem', borderRadius: '999px' }}
                placeholder={t.projects.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <SkeletonGrid count={3} />
          ) : filteredProjects.length === 0 ? (
            <EmptyState
              title={t.projects.noResultsTitle}
              description={t.projects.noResultsDesc}
              actionLabel={t.projects.resetFilters}
              onAction={() => {
                setSelectedCat('All');
                setSearch('');
              }}
            />
          ) : (
            <div className="grid-3">
              {filteredProjects.slice(0, 6).map((p) => (
                <ProjectCard key={p._id} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Interactive Village Map Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.home.mapKicker}</span>
              <h2 className="section-title">{t.home.mapHeading}</h2>
              <p className="section-subtitle">{t.home.mapSub}</p>
            </div>
            <Link to="/about" className="btn btn-outline btn-sm">
              {t.nav.about} <ArrowRight size={15} />
            </Link>
          </div>
          <VillageMap landmarks={village.landmarks || sampleVillageInfo.landmarks} showRegionalEmbed={false} />
        </div>
      </section>

      {/* 8. Latest Village Announcements & 9. Youth Opportunities */}
      <section className="section section-tinted">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            {/* Announcements */}
            <div>
              <div className="section-header">
                <div>
                  <span className="section-kicker">{t.home.announcementsKicker}</span>
                  <h2 className="section-title">{t.home.announcementsHeading}</h2>
                  <p className="section-subtitle">{t.home.announcementsSub}</p>
                </div>
              </div>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {announcements.map((ann) => (
                  <div key={ann._id} className="card card-hover">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span className="badge badge-emerald">
                        <Bell size={12} /> {pick(ann.category)}
                      </span>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-500)' }}>{ann.date}</span>
                    </div>
                    <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.04rem', color: 'var(--forest-950)' }}>
                      {pick(ann.title)}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-600)' }}>{pick(ann.description)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Youth Opportunities */}
            <div>
              <div className="section-header">
                <div>
                  <span className="section-kicker">{t.home.youthKicker}</span>
                  <h2 className="section-title">{t.home.youthHeading}</h2>
                  <p className="section-subtitle">{t.home.youthSub}</p>
                </div>
                <Link to="/youth" className="btn btn-outline btn-sm">
                  {t.home.exploreYouth} <ArrowRight size={15} />
                </Link>
              </div>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {youth.map((item) => (
                  <div key={item._id} className="card card-hover" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="icon-box icon-forest">
                      <Cpu size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-emerald">{pick(item.duration)}</span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-500)' }}>{pick(item.mode)}</span>
                      </div>
                      <h3 style={{ margin: '0.4rem 0 0.25rem', fontSize: '1.03rem', color: 'var(--forest-950)' }}>
                        {pick(item.title)}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-600)' }}>{pick(item.description)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Community Feedback Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t.home.feedbackKicker}</span>
              <h2 className="section-title">{t.home.feedbackHeading}</h2>
              <p className="section-subtitle">{t.home.feedbackSub}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <CircularProgress value={avgProgress || 62} size={68} label="Demo Index" />
              <Link to="/complaints" className="btn btn-outline btn-sm">
                {t.home.openComplaintsPortal}
              </Link>
            </div>
          </div>

          <div className="grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
            {/* Existing Community Voices */}
            <div style={{ display: 'grid', gap: '1rem' }}>
              {feedbackList.slice(0, 4).map((fb) => (
                <div key={fb._id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span className="badge badge-emerald">{pick(fb.topic)}</span>
                    <div style={{ display: 'inline-flex', gap: '2px', color: '#059669' }} aria-label={`${fb.rating} out of 5 stars`}>
                      {Array.from({ length: fb.rating || 5 }).map((_, i) => (
                        <Star key={i} size={14} fill="#059669" />
                      ))}
                    </div>
                  </div>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.93rem', color: 'var(--ink-700)' }}>
                    “{pick(fb.message)}”
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--ink-500)' }}>
                    <strong style={{ color: 'var(--forest-950)' }}>{fb.name}</strong>
                    <span>{pick(fb.role)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Accessible Community Feedback Form */}
            <div className="card card-xl" style={{ background: 'linear-gradient(165deg, var(--white) 0%, var(--mint-25) 100%)' }}>
              <h3 style={{ marginTop: 0, color: 'var(--forest-950)' }}>{t.home.feedbackFormTitle}</h3>

              {fbSuccess && (
                <div className="alert alert-success">
                  <CheckCircle2 size={18} />
                  <span>{t.home.feedbackSuccess}</span>
                </div>
              )}

              <form onSubmit={handleFeedbackSubmit} noValidate>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fb-name">{t.home.feedbackName}</label>
                    <input
                      id="fb-name"
                      className="form-control"
                      aria-invalid={Boolean(fbErrors.name)}
                      value={fbForm.name}
                      onChange={(e) => {
                        setFbForm({ ...fbForm, name: e.target.value });
                        if (fbErrors.name) setFbErrors({ ...fbErrors, name: '' });
                      }}
                    />
                    {fbErrors.name && (
                      <div className="field-error"><AlertCircle size={13} /> {fbErrors.name}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="fb-role">{t.home.feedbackWard}</label>
                    <input
                      id="fb-role"
                      placeholder="e.g. Ward 2 Resident"
                      className="form-control"
                      aria-invalid={Boolean(fbErrors.role)}
                      value={fbForm.role}
                      onChange={(e) => {
                        setFbForm({ ...fbForm, role: e.target.value });
                        if (fbErrors.role) setFbErrors({ ...fbErrors, role: '' });
                      }}
                    />
                    {fbErrors.role && (
                      <div className="field-error"><AlertCircle size={13} /> {fbErrors.role}</div>
                    )}
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fb-topic">{t.home.feedbackTopic}</label>
                    <select
                      id="fb-topic"
                      className="form-control"
                      value={fbForm.topic}
                      onChange={(e) => setFbForm({ ...fbForm, topic: e.target.value })}
                    >
                      <option value="Solar Water Grid">Solar Water Grid</option>
                      <option value="Digital Village">Digital Village</option>
                      <option value="Youth & AI Skills">Youth & AI Skills</option>
                      <option value="Education & Health">Education & Health</option>
                      <option value="Roads & Eco-Agri">Roads & Eco-Agri</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="fb-rating">Rating</label>
                    <select
                      id="fb-rating"
                      className="form-control"
                      value={fbForm.rating}
                      onChange={(e) => setFbForm({ ...fbForm, rating: Number(e.target.value) })}
                    >
                      <option value={5}>5 ★ — Excellent</option>
                      <option value={4}>4 ★ — Very Good</option>
                      <option value={3}>3 ★ — Good</option>
                      <option value={2}>2 ★ — Needs Attention</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="fb-msg">{t.home.feedbackMessage}</label>
                  <textarea
                    id="fb-msg"
                    rows={3}
                    className="form-control"
                    aria-invalid={Boolean(fbErrors.message)}
                    value={fbForm.message}
                    onChange={(e) => {
                      setFbForm({ ...fbForm, message: e.target.value });
                      if (fbErrors.message) setFbErrors({ ...fbErrors, message: '' });
                    }}
                  />
                  {fbErrors.message && (
                    <div className="field-error"><AlertCircle size={13} /> {fbErrors.message}</div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button type="submit" className="btn btn-primary">
                    <Send size={15} /> {t.home.feedbackSubmit}
                  </button>
                  <Link to="/complaints" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--emerald-700)' }}>
                    {t.home.goToComplaints} →
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <MissionModal open={missionOpen} onClose={() => setMissionOpen(false)} />
    </div>
  );
}
