import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.85rem' }}>
              <BrandLogo size={38} />
              <div>
                <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{t.brandName}</h3>
                <span style={{ fontSize: '0.76rem', color: 'var(--emerald-400)', fontWeight: 600 }}>
                  {t.siteLocation}
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>{t.footer.aboutText}</p>
          </div>

          <div>
            <h4>{t.footer.portalLinks}</h4>
            <ul className="footer-links">
              <li><Link to="/">{t.nav.home}</Link></li>
              <li><Link to="/about">{t.nav.about}</Link></li>
              <li><Link to="/digital-village">{t.nav.digitalVillage}</Link></li>
              <li><Link to="/projects">{t.nav.projects}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.citizenLinks}</h4>
            <ul className="footer-links">
              <li><Link to="/tracking">{t.nav.tracking}</Link></li>
              <li><Link to="/youth">{t.nav.youth}</Link></li>
              <li><Link to="/schemes">{t.nav.schemes}</Link></li>
              <li><Link to="/complaints">{t.nav.complaints}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.disclaimerTitle}</h4>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.65, marginTop: 0 }}>{t.footer.disclaimerText}</p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Link to="/dashboard" className="btn btn-white btn-sm">
                {t.nav.dashboard}
              </Link>
              <Link to="/login" className="btn btn-glass btn-sm">
                {t.nav.login}
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>{t.siteLocation}</span>
        </div>
      </div>
    </footer>
  );
}
