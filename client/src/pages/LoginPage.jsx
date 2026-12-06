import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import BrandLogo from '../components/BrandLogo';
import SampleNoticeBanner from '../components/SampleNoticeBanner';

export default function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [mode, setMode] = useState('signin'); // 'signin' | 'register'
  const [rolePreset, setRolePreset] = useState('srinu'); // 'srinu' | 'villager' | 'admin'
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [currentUser, setCurrentUser] = useState(() => api.getCurrentUser());

  const [form, setForm] = useState({
    name: '',
    ward: '',
    email: 'srinu',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const sync = () => setCurrentUser(api.getCurrentUser());
    window.addEventListener('gc-auth-changed', sync);
    return () => window.removeEventListener('gc-auth-changed', sync);
  }, []);

  const applyDemoPreset = (role) => {
    setRolePreset(role);
    setMode('signin');
    setServerError('');
    setErrors({});
    if (role === 'srinu') {
      setForm((prev) => ({
        ...prev,
        email: 'srinu',
        password: 'srinu @123',
      }));
    } else if (role === 'admin') {
      setForm((prev) => ({
        ...prev,
        email: 'admin@asrsmartvillage.example',
        password: 'Admin@123',
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        email: 'villager@gramconnect.example',
        password: 'Village@123',
      }));
    }
  };

  const validate = () => {
    const next = {};
    if (mode === 'register') {
      if (!form.name.trim()) next.name = t.validation.required;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        next.email = t.validation.email;
      }
    } else if (!form.email.trim()) {
      next.email = t.validation.required;
    }
    if (form.password.length < 6) {
      next.password = t.validation.password;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      let res;
      if (mode === 'register') {
        res = await api.register(form);
      } else {
        res = await api.login(form.email, form.password);
      }
      setCurrentUser(res.user);
      setTimeout(() => {
        navigate(res.user.role === 'admin' ? '/dashboard' : '/');
      }, 650);
    } catch (err) {
      setServerError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    api.logout();
    setCurrentUser(null);
  };

  return (
    <div className="page-transition">
      <section className="auth-section">
        <div className="container">
          <SampleNoticeBanner />

          <div className="auth-shell">
            {/* Left GreenTech Visual Showcase Panel */}
            <div className="auth-visual-panel">
              <img
                src="./images/hero-village.jpg"
                alt="Green hills and sustainable homes in ASR District"
              />
              <div className="auth-visual-scrim" aria-hidden="true" />

              <div className="auth-visual-content">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                  <BrandLogo size={44} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
                      {t.brandName}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--emerald-200)', fontWeight: 600 }}>
                      {t.siteLocation}
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.36rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid rgba(167, 243, 208, 0.35)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    marginBottom: '1rem',
                  }}
                >
                  <Sparkles size={14} /> {t.login.badge}
                </span>

                <h1 style={{ margin: '0 0 0.85rem', fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', lineHeight: 1.15, fontWeight: 800 }}>
                  {t.login.panelTitle}
                </h1>
                <p style={{ margin: '0 0 1.75rem', color: 'rgba(236, 253, 245, 0.88)', fontSize: '0.96rem' }}>
                  {t.login.panelSubtitle}
                </p>
              </div>

              <div
                className="auth-visual-content"
                style={{
                  background: 'rgba(2, 44, 34, 0.56)',
                  backdropFilter: 'blur(14px)',
                  border: '1px solid rgba(167, 243, 208, 0.22)',
                  borderRadius: '18px',
                  padding: '1.15rem',
                  display: 'grid',
                  gap: '0.65rem',
                }}
              >
                {t.login.highlights.map((item) => (
                  <div
                    key={item}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.88rem', fontWeight: 600 }}
                  >
                    <CheckCircle2 size={16} color="#34d399" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Clean SaaS Auth Form Panel */}
            <div className="auth-form-panel">
              {currentUser ? (
                <div style={{ display: 'grid', gap: '1.25rem' }}>
                  <div className="alert alert-success" style={{ marginBottom: 0 }}>
                    <CheckCircle2 size={20} />
                    <div>
                      <strong>{t.login.signedInTitle}</strong>
                      <div style={{ fontSize: '0.84rem' }}>{t.login.signedInSub}</div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '1.25rem',
                      borderRadius: '18px',
                      background: 'var(--mint-25)',
                      border: '1px solid var(--emerald-200)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.95rem',
                    }}
                  >
                    <div className="icon-box icon-forest">
                      {currentUser.role === 'admin' ? <ShieldCheck size={22} /> : <User size={22} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.08rem', color: 'var(--forest-950)' }}>
                        {currentUser.name}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--ink-600)' }}>{currentUser.email}</div>
                      <span className="badge badge-emerald" style={{ marginTop: '0.4rem' }}>
                        {currentUser.role === 'admin' ? t.login.adminRole : t.login.villagerRole} • {currentUser.ward}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <Link to="/dashboard" className="btn btn-primary">
                      {t.login.goDashboard} <ArrowRight size={16} />
                    </Link>
                    <Link to="/" className="btn btn-outline">
                      {t.login.goHome}
                    </Link>
                    <button type="button" className="btn btn-danger" onClick={handleLogout}>
                      <LogOut size={16} /> {t.login.signOut}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Sign In vs Create Demo Account Switcher */}
                  <div className="tabs" style={{ marginBottom: '1.25rem' }}>
                    <button
                      type="button"
                      className={`tab-btn ${mode === 'signin' ? 'active' : ''}`}
                      onClick={() => {
                        setMode('signin');
                        setErrors({});
                        setServerError('');
                      }}
                    >
                      <Lock size={15} /> {t.login.signInTab}
                    </button>
                    <button
                      type="button"
                      className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
                      onClick={() => {
                        setMode('register');
                        setErrors({});
                        setServerError('');
                        setForm((prev) => ({ ...prev, email: '', password: '' }));
                      }}
                    >
                      <UserPlus size={15} /> {t.login.registerTab}
                    </button>
                  </div>

                  {/* Quick Demo Role Autofill Bar */}
                  {mode === 'signin' && (
                    <div
                      style={{
                        background: 'var(--emerald-50)',
                        border: '1px solid var(--emerald-200)',
                        borderRadius: '14px',
                        padding: '0.85rem 1rem',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--forest-900)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.55rem' }}>
                        {t.login.demoBoxTitle}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.55rem' }}>
                        <button
                          type="button"
                          className={`chip ${rolePreset === 'srinu' ? 'active' : ''}`}
                          onClick={() => applyDemoPreset('srinu')}
                          style={{ fontSize: '0.78rem', padding: '0.38rem 0.78rem' }}
                        >
                          <ShieldCheck size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
                          {t.login.autofillSrinu}
                        </button>
                        <button
                          type="button"
                          className={`chip ${rolePreset === 'villager' ? 'active' : ''}`}
                          onClick={() => applyDemoPreset('villager')}
                          style={{ fontSize: '0.78rem', padding: '0.38rem 0.78rem' }}
                        >
                          <User size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
                          {t.login.autofillVillager}
                        </button>
                        <button
                          type="button"
                          className={`chip ${rolePreset === 'admin' ? 'active' : ''}`}
                          onClick={() => applyDemoPreset('admin')}
                          style={{ fontSize: '0.78rem', padding: '0.38rem 0.78rem' }}
                        >
                          <ShieldCheck size={13} style={{ marginRight: '0.3rem', verticalAlign: '-2px' }} />
                          {t.login.autofillAdmin}
                        </button>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-700)' }}>
                        Name: <code>srinu</code> • Password: <code>srinu @123</code>
                      </div>
                    </div>
                  )}

                  {serverError && (
                    <div className="alert alert-error" role="alert">
                      <AlertCircle size={18} />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    {mode === 'register' && (
                      <div className="grid-2">
                        <div className="form-group">
                          <label className="form-label" htmlFor="login-name">{t.login.fullName}</label>
                          <input
                            id="login-name"
                            className="form-control"
                            placeholder="e.g. Padma Killo"
                            aria-invalid={Boolean(errors.name)}
                            value={form.name}
                            onChange={(e) => {
                              setForm({ ...form, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: '' });
                            }}
                          />
                          {errors.name && <div className="field-error"><AlertCircle size={13} /> {errors.name}</div>}
                        </div>
                        <div className="form-group">
                          <label className="form-label" htmlFor="login-ward">{t.login.ward}</label>
                          <input
                            id="login-ward"
                            className="form-control"
                            placeholder="e.g. Ward 3"
                            value={form.ward}
                            onChange={(e) => setForm({ ...form, ward: e.target.value })}
                          />
                        </div>
                      </div>
                    )}

                    <div className="form-group">
                      <label className="form-label" htmlFor="login-email">{t.login.email}</label>
                      <input
                        id="login-email"
                        type={mode === 'register' ? 'email' : 'text'}
                        autoComplete={mode === 'register' ? 'email' : 'username'}
                        className="form-control"
                        placeholder={mode === 'register' ? 'you@example.com' : 'srinu or email'}
                        aria-invalid={Boolean(errors.email)}
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                      />
                      {errors.email && <div className="field-error"><AlertCircle size={13} /> {errors.email}</div>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="login-password">{t.login.password}</label>
                      <div className="password-wrap">
                        <input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                          className="form-control"
                          style={{ paddingRight: '2.6rem' }}
                          placeholder="••••••••"
                          aria-invalid={Boolean(errors.password)}
                          value={form.password}
                          onChange={(e) => {
                            setForm({ ...form, password: e.target.value });
                            if (errors.password) setErrors({ ...errors, password: '' });
                          }}
                        />
                        <button
                          type="button"
                          className="password-toggle-btn"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                      {errors.password && <div className="field-error"><AlertCircle size={13} /> {errors.password}</div>}
                    </div>

                    {mode === 'signin' && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem', fontSize: '0.84rem' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', color: 'var(--ink-700)', fontWeight: 600 }}>
                          <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                            style={{ accentColor: '#059669' }}
                          />
                          <span>{t.login.rememberMe}</span>
                        </label>
                      </div>
                    )}

                    <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%' }}>
                      {mode === 'signin' ? t.login.signInBtn : t.login.registerBtn}
                      <ArrowRight size={16} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
