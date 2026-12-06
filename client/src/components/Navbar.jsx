import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, LogIn, Menu, User, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => api.getCurrentUser());

  useEffect(() => {
    const syncUser = () => setCurrentUser(api.getCurrentUser());
    window.addEventListener('gc-auth-changed', syncUser);
    return () => window.removeEventListener('gc-auth-changed', syncUser);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/digital-village', label: t.nav.digitalVillage },
    { to: '/projects', label: t.nav.projects },
    { to: '/tracking', label: t.nav.tracking },
    { to: '/youth', label: t.nav.youth },
    { to: '/schemes', label: t.nav.schemes },
    { to: '/complaints', label: t.nav.complaints },
  ];

  return (
    <>
      <div className="demo-strip">
        <div className="container demo-strip-inner">
          <span className="demo-pill-inline">
            <span className="demo-dot" aria-hidden="true" />
            {t.topBanner}
          </span>
          <span style={{ opacity: 0.85 }}>GreenTech SaaS UI Prototype • EN / తెలుగు</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" onClick={() => setMobileOpen(false)}>
            <BrandLogo size={42} />
            <div>
              <div className="brand-title">{t.brandName}</div>
              <div className="brand-subtitle">{t.siteLocation}</div>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <LayoutDashboard size={15} />
              {t.nav.dashboard}
            </NavLink>
          </nav>

          <div className="nav-actions">
            <Link
              to="/login"
              className="btn btn-outline btn-sm"
              style={{ padding: '0.4rem 0.85rem' }}
            >
              {currentUser ? <User size={15} /> : <LogIn size={15} />}
              <span>{currentUser ? currentUser.name.split(' ')[0] : t.nav.login}</span>
            </Link>

            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'te' ? 'active' : ''}`}
                onClick={() => setLang('te')}
              >
                తెలుగు
              </button>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {t.nav.dashboard}
          </NavLink>
          <NavLink
            to="/login"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {t.nav.login}
          </NavLink>
        </div>
      </header>
    </>
  );
}
