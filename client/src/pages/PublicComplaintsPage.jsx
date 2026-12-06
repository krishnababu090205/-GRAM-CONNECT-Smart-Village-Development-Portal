import { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Search, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import SampleNoticeBanner from '../components/SampleNoticeBanner';

export default function PublicComplaintsPage() {
  const { t } = useLanguage();

  const [form, setForm] = useState({
    citizenName: '',
    phone: '',
    ward: '',
    category: 'Drinking Water',
    subject: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copied, setCopied] = useState(false);

  const [trackingQuery, setTrackingQuery] = useState('ASR-2026-1001');
  const [trackedResult, setTrackedResult] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [searching, setSearching] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.citizenName.trim()) errs.citizenName = t.validation.required;
    if (!/^\d{10}$/.test(form.phone.trim())) errs.phone = t.validation.phone;
    if (!form.ward.trim()) errs.ward = t.validation.required;
    if (!form.subject.trim()) errs.subject = t.validation.required;
    if (form.description.trim().length < 10) errs.description = t.validation.minChars;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const created = await api.submitComplaint(form);
      setSubmittedRecord(created);
      setTrackingQuery(created.trackingId);
      setTrackedResult(created);
      setTrackError('');
      setForm({
        citizenName: '',
        phone: '',
        ward: '',
        category: 'Drinking Water',
        subject: '',
        description: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!trackingQuery.trim()) return;
    setSearching(true);
    setTrackError('');
    try {
      const found = await api.trackComplaint(trackingQuery);
      setTrackedResult(found);
    } catch {
      setTrackedResult(null);
      setTrackError(t.complaints.notFound);
    } finally {
      setSearching(false);
    }
  };

  const copyTrackingId = () => {
    if (!submittedRecord?.trackingId) return;
    navigator.clipboard?.writeText(submittedRecord.trackingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusClass = (status) => {
    if (status === 'Resolved') return 'badge-emerald';
    if (status === 'In Progress') return 'badge-forest';
    if (status === 'Under Review') return 'badge-amber';
    return 'badge-slate';
  };

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.complaints.title}</h1>
          <p>{t.complaints.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
          <div className="card card-xl">
            <h2 style={{ marginTop: 0, color: 'var(--forest-950)' }}>{t.complaints.formTitle}</h2>

            {submittedRecord && (
              <div className="alert alert-success" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <CheckCircle2 size={18} />
                  <span>{t.complaints.submittedTitle}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <span>
                    {t.complaints.yourTrackingId}: <strong>{submittedRecord.trackingId}</strong>
                  </span>
                  <button type="button" className="btn btn-outline btn-sm" onClick={copyTrackingId}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? t.complaints.copied : t.complaints.copyId}
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="cmp-name">{t.complaints.name}</label>
                  <input
                    id="cmp-name"
                    className="form-control"
                    aria-invalid={Boolean(errors.citizenName)}
                    value={form.citizenName}
                    onChange={(e) => {
                      setForm({ ...form, citizenName: e.target.value });
                      if (errors.citizenName) setErrors({ ...errors, citizenName: '' });
                    }}
                  />
                  {errors.citizenName && <div className="field-error"><AlertCircle size={13} /> {errors.citizenName}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="cmp-phone">{t.complaints.phone}</label>
                  <input
                    id="cmp-phone"
                    type="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    className="form-control"
                    aria-invalid={Boolean(errors.phone)}
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                  />
                  {errors.phone && <div className="field-error"><AlertCircle size={13} /> {errors.phone}</div>}
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="cmp-ward">{t.complaints.ward}</label>
                  <input
                    id="cmp-ward"
                    placeholder="e.g. Ward 2 – Kotha Veedhi"
                    className="form-control"
                    aria-invalid={Boolean(errors.ward)}
                    value={form.ward}
                    onChange={(e) => {
                      setForm({ ...form, ward: e.target.value });
                      if (errors.ward) setErrors({ ...errors, ward: '' });
                    }}
                  />
                  {errors.ward && <div className="field-error"><AlertCircle size={13} /> {errors.ward}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="cmp-cat">{t.complaints.category}</label>
                  <select
                    id="cmp-cat"
                    className="form-control"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="Drinking Water">Drinking Water</option>
                    <option value="Roads and Streetlights">Roads & Streetlights</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Digital Services">Digital Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cmp-subject">{t.complaints.subject}</label>
                <input
                  id="cmp-subject"
                  className="form-control"
                  aria-invalid={Boolean(errors.subject)}
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: '' });
                  }}
                />
                {errors.subject && <div className="field-error"><AlertCircle size={13} /> {errors.subject}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cmp-desc">{t.complaints.description}</label>
                <textarea
                  id="cmp-desc"
                  rows={4}
                  className="form-control"
                  aria-invalid={Boolean(errors.description)}
                  value={form.description}
                  onChange={(e) => {
                    setForm({ ...form, description: e.target.value });
                    if (errors.description) setErrors({ ...errors, description: '' });
                  }}
                />
                {errors.description && <div className="field-error"><AlertCircle size={13} /> {errors.description}</div>}
              </div>

              <button type="submit" disabled={submitting} className="btn btn-primary">
                <Send size={16} />
                {submitting ? t.complaints.submitting : t.complaints.submitBtn}
              </button>
            </form>
          </div>

          <div className="card card-xl">
            <h2 style={{ marginTop: 0, color: 'var(--forest-950)' }}>{t.complaints.trackTitle}</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-500)', marginTop: 0 }}>
              {t.complaints.sampleIdsHint}
            </p>

            <form onSubmit={handleTrack} style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <input
                aria-label={t.complaints.trackPlaceholder}
                className="form-control"
                placeholder={t.complaints.trackPlaceholder}
                value={trackingQuery}
                onChange={(e) => setTrackingQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={searching} style={{ whiteSpace: 'nowrap' }}>
                <Search size={16} />
                {t.complaints.trackBtn}
              </button>
            </form>

            {trackError && (
              <div className="alert alert-error">
                <AlertCircle size={18} />
                <span>{trackError}</span>
              </div>
            )}

            {trackedResult && (
              <div
                style={{
                  border: '1px solid var(--emerald-200)',
                  borderRadius: '16px',
                  padding: '1.2rem',
                  background: 'var(--mint-25)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  <strong style={{ fontSize: '1rem', color: 'var(--forest-950)' }}>
                    {trackedResult.trackingId}
                  </strong>
                  <span className={`badge ${getStatusClass(trackedResult.status)}`}>
                    {t.statuses[trackedResult.status] || trackedResult.status}
                  </span>
                </div>

                <h4 style={{ margin: '0 0 0.35rem', color: 'var(--forest-950)' }}>{trackedResult.subject}</h4>
                <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'var(--ink-600)' }}>
                  {trackedResult.description}
                </p>

                <div style={{ fontSize: '0.84rem', color: 'var(--ink-700)', display: 'grid', gap: '0.35rem' }}>
                  <div>
                    <strong>{t.complaints.category}:</strong> {trackedResult.category} • {trackedResult.ward}
                  </div>
                  <div>
                    <strong>{t.complaints.remarks}:</strong>{' '}
                    {trackedResult.adminRemarks || 'Awaiting review'}
                  </div>
                  <div style={{ color: 'var(--ink-500)' }}>
                    {t.complaints.submittedOn}:{' '}
                    {new Date(trackedResult.createdAt).toLocaleDateString()} |{' '}
                    {t.complaints.lastUpdated}:{' '}
                    {new Date(trackedResult.updatedAt || trackedResult.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
