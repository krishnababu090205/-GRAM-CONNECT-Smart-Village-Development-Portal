import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Globe,
  GraduationCap,
  Lightbulb,
  MapPin,
  PlusCircle,
  Wifi,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_STATUSES } from '../data/sampleData';
import { api } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';
import { ProgressBar } from '../components/ProgressVisuals';
import SampleNoticeBanner from '../components/SampleNoticeBanner';
import StatCard from '../components/StatCard';

const emptyDigitalForm = {
  nameEn: '',
  nameTe: '',
  locationEn: '',
  budget: 350000,
  startDate: '2026-12-10',
  completionDate: '2027-06-30',
  status: 'Planned',
  progress: 10,
  descriptionEn: '',
  descriptionTe: '',
};

export default function DigitalVillagePage() {
  const { t, pick } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyDigitalForm);
  const [errors, setErrors] = useState({});
  const [createdBanner, setCreatedBanner] = useState(false);

  const loadDigitalProjects = () => {
    api.getProjects().then((res) => {
      const list = (res.data || []).filter((p) => p.category === 'Digital Village');
      setProjects(list);
    });
  };

  useEffect(() => {
    loadDigitalProjects();
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.nameEn.trim()) errs.nameEn = t.validation.required;
    if (!form.locationEn.trim()) errs.locationEn = t.validation.required;
    if (form.descriptionEn.trim().length < 10) errs.descriptionEn = t.validation.minChars;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await api.createProject({
      name: { en: form.nameEn, te: form.nameTe || form.nameEn },
      category: 'Digital Village',
      description: {
        en: form.descriptionEn,
        te: form.descriptionTe || form.descriptionEn,
      },
      budget: Number(form.budget),
      startDate: form.startDate,
      completionDate: form.completionDate,
      status: form.status,
      progress: Number(form.progress),
      location: {
        en: form.locationEn,
        te: form.locationEn,
      },
    });
    setForm(emptyDigitalForm);
    setCreatedBanner(true);
    loadDigitalProjects();
    setTimeout(() => setCreatedBanner(false), 4000);
  };

  const pillarIcons = [Wifi, Globe, Cpu, Lightbulb];

  const getStatusBadge = (status) => {
    if (status === 'Completed') return 'badge-emerald';
    if (status === 'In Progress') return 'badge-forest';
    if (status === 'On Hold') return 'badge-red';
    return 'badge-amber';
  };

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.digitalVillage.title}</h1>
          <p>{t.digitalVillage.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="grid-4" style={{ marginBottom: '2.25rem' }}>
          <StatCard label={t.digitalVillage.stats.wifiHotspots} value={<AnimatedCounter target={3} />} note="Demo Hotspots" icon={Wifi} tone="emerald" />
          <StatCard label={t.digitalVillage.stats.sevaKiosks} value={<AnimatedCounter target={2} />} note="E-Governance" icon={Globe} tone="forest" />
          <StatCard label={t.digitalVillage.stats.smartRooms} value={<AnimatedCounter target={2} />} note="ZP School Campus" icon={GraduationCap} tone="emerald" />
          <StatCard label={t.digitalVillage.stats.solarLights} value={<AnimatedCounter target={45} />} note="Demo Solar Grid" icon={Lightbulb} tone="amber" />
        </div>

        <div className="section-header">
          <div>
            <h2 className="section-title">{t.digitalVillage.servicesHeading}</h2>
            <p className="section-subtitle">{t.digitalVillage.servicesSub}</p>
          </div>
        </div>

        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          {t.digitalVillage.pillars.map((pillar, idx) => {
            const IconComp = pillarIcons[idx % pillarIcons.length];
            return (
              <div key={pillar.title} className="card card-xl card-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <div className={`icon-box ${idx % 2 === 0 ? 'icon-emerald' : 'icon-forest'}`}>
                    <IconComp size={20} />
                  </div>
                  <span className="badge badge-emerald">{pillar.tag}</span>
                </div>
                <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.03rem', color: 'var(--forest-950)' }}>
                  {pillar.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--ink-600)' }}>
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
          <div className="card card-xl">
            <h2 style={{ marginTop: 0, color: 'var(--forest-950)' }}>{t.digitalVillage.createHeading}</h2>
            <p style={{ marginTop: 0, fontSize: '0.9rem', color: 'var(--ink-600)' }}>
              {t.digitalVillage.createSub}
            </p>

            {createdBanner && (
              <div className="alert alert-success">
                <CheckCircle2 size={18} />
                <span>{t.digitalVillage.createdMsg}</span>
              </div>
            )}

            <form onSubmit={handleCreate} noValidate>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-name-en">{t.digitalVillage.nameEn}</label>
                  <input
                    id="dv-name-en"
                    placeholder="e.g. Ward 3 Fiber Wi-Fi Hub"
                    className="form-control"
                    aria-invalid={Boolean(errors.nameEn)}
                    value={form.nameEn}
                    onChange={(e) => {
                      setForm({ ...form, nameEn: e.target.value });
                      if (errors.nameEn) setErrors({ ...errors, nameEn: '' });
                    }}
                  />
                  {errors.nameEn && <div className="field-error"><AlertCircle size={13} /> {errors.nameEn}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-name-te">{t.digitalVillage.nameTe}</label>
                  <input
                    id="dv-name-te"
                    placeholder="ఉదా. వార్డు 3 ఫైబర్ వై-ఫై హబ్"
                    className="form-control"
                    value={form.nameTe}
                    onChange={(e) => setForm({ ...form, nameTe: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-loc">{t.digitalVillage.location}</label>
                  <input
                    id="dv-loc"
                    placeholder="e.g. Ward 3 Community Hall"
                    className="form-control"
                    aria-invalid={Boolean(errors.locationEn)}
                    value={form.locationEn}
                    onChange={(e) => {
                      setForm({ ...form, locationEn: e.target.value });
                      if (errors.locationEn) setErrors({ ...errors, locationEn: '' });
                    }}
                  />
                  {errors.locationEn && <div className="field-error"><AlertCircle size={13} /> {errors.locationEn}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-budget">{t.digitalVillage.budget}</label>
                  <input
                    id="dv-budget"
                    type="number"
                    min="0"
                    className="form-control"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid-3">
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-start">{t.digitalVillage.startDate}</label>
                  <input
                    id="dv-start"
                    type="date"
                    className="form-control"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-end">{t.digitalVillage.completionDate}</label>
                  <input
                    id="dv-end"
                    type="date"
                    className="form-control"
                    value={form.completionDate}
                    onChange={(e) => setForm({ ...form, completionDate: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="dv-status">{t.digitalVillage.status}</label>
                  <select
                    id="dv-status"
                    className="form-control"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    {PROJECT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {t.statuses[s] || s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="dv-prog">
                  {t.digitalVillage.progress}: {form.progress}%
                </label>
                <input
                  id="dv-prog"
                  type="range"
                  min="0"
                  max="100"
                  className="form-control"
                  value={form.progress}
                  onChange={(e) => setForm({ ...form, progress: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="dv-desc-en">{t.digitalVillage.descriptionEn}</label>
                <textarea
                  id="dv-desc-en"
                  rows={3}
                  placeholder="Describe the digital village initiative..."
                  className="form-control"
                  aria-invalid={Boolean(errors.descriptionEn)}
                  value={form.descriptionEn}
                  onChange={(e) => {
                    setForm({ ...form, descriptionEn: e.target.value });
                    if (errors.descriptionEn) setErrors({ ...errors, descriptionEn: '' });
                  }}
                />
                {errors.descriptionEn && <div className="field-error"><AlertCircle size={13} /> {errors.descriptionEn}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="dv-desc-te">{t.digitalVillage.descriptionTe}</label>
                <textarea
                  id="dv-desc-te"
                  rows={2}
                  className="form-control"
                  value={form.descriptionTe}
                  onChange={(e) => setForm({ ...form, descriptionTe: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <PlusCircle size={16} />
                {t.digitalVillage.createBtn}
              </button>
            </form>
          </div>

          <div>
            <div className="section-header">
              <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
                {t.digitalVillage.projectsHeading} ({projects.length})
              </h2>
              <Link to="/tracking" className="btn btn-outline btn-sm">
                {t.projects.viewInTracking} →
              </Link>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {projects.map((p) => (
                <div key={p._id} className="card card-xl card-hover">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <span className="badge badge-emerald">Digital Village</span>
                    <span className={`badge ${getStatusBadge(p.status)}`}>
                      {t.statuses[p.status] || p.status}
                    </span>
                  </div>

                  <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.08rem', color: 'var(--forest-950)' }}>
                    {pick(p.name)}
                  </h3>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem', color: 'var(--ink-600)' }}>
                    {pick(p.description)}
                  </p>

                  {p.location && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.82rem',
                        color: 'var(--ink-500)',
                        marginBottom: '0.6rem',
                      }}
                    >
                      <MapPin size={14} />
                      <span>{pick(p.location)}</span>
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      marginBottom: '0.35rem',
                    }}
                  >
                    <span>{t.projects.progress}</span>
                    <span>{p.progress}%</span>
                  </div>
                  <ProgressBar value={p.progress} />

                  <div style={{ fontSize: '0.83rem', color: 'var(--ink-700)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.8rem' }}>
                    <span>
                      {t.projects.budget}: <strong>₹{Number(p.budget || 0).toLocaleString('en-IN')}</strong>
                    </span>
                    <span>
                      {p.startDate} → {p.completionDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
