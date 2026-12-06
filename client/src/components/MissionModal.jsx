import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';

export default function MissionModal({ open, onClose }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', phone: '', role: t.missionModal.roles[0] });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, role: t.missionModal.roles[0] }));
  }, [t]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t.validation.required;
    if (!/^\d{10}$/.test(form.phone.trim())) next.phone = t.validation.phone;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    await api.submitMissionPledge(form);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '', role: t.missionModal.roles[0] });
      onClose();
    }, 1800);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mission-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card page-transition">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="icon-box icon-emerald">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 id="mission-modal-title" style={{ margin: 0, fontSize: '1.22rem', color: 'var(--forest-950)' }}>
                {t.missionModal.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              background: 'var(--surface-100)',
              border: '1px solid var(--border-200)',
              borderRadius: '10px',
              padding: '0.35rem',
              cursor: 'pointer',
              color: 'var(--ink-700)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 1.2rem', fontSize: '0.9rem', color: 'var(--ink-600)' }}>
          {t.missionModal.subtitle}
        </p>

        {submitted ? (
          <div className="alert alert-success">
            <CheckCircle2 size={18} />
            <span>{t.missionModal.success}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="pledge-name">
                {t.missionModal.name}
              </label>
              <input
                id="pledge-name"
                className="form-control"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'pledge-name-err' : undefined}
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
              />
              {errors.name && (
                <div id="pledge-name-err" className="field-error">
                  <AlertCircle size={14} /> {errors.name}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pledge-phone">
                {t.missionModal.phone}
              </label>
              <input
                id="pledge-phone"
                type="tel"
                maxLength={10}
                placeholder="9876543210"
                className="form-control"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'pledge-phone-err' : undefined}
                value={form.phone}
                onChange={(e) => {
                  setForm({ ...form, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: '' });
                }}
              />
              {errors.phone && (
                <div id="pledge-phone-err" className="field-error">
                  <AlertCircle size={14} /> {errors.phone}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pledge-role">
                {t.missionModal.role}
              </label>
              <select
                id="pledge-role"
                className="form-control"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                {t.missionModal.roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.4rem' }}>
              {t.missionModal.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
