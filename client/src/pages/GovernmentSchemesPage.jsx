import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, FileCheck2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import SampleNoticeBanner from '../components/SampleNoticeBanner';

export default function GovernmentSchemesPage() {
  const { t, pick } = useLanguage();
  const [schemes, setSchemes] = useState([]);
  const [selectedCat, setSelectedCat] = useState('All');

  useEffect(() => {
    api.getSchemes().then((data) => setSchemes(data || []));
  }, []);

  const categories = ['All', ...Array.from(new Set(schemes.map((s) => pick(s.category))))];
  const filtered =
    selectedCat === 'All' ? schemes : schemes.filter((s) => pick(s.category) === selectedCat);

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.schemes.title}</h1>
          <p>{t.schemes.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="alert" style={{ background: 'var(--amber-50)', border: '1px solid var(--amber-100)', color: 'var(--ink-800)' }}>
          <FileCheck2 size={18} color="#b45309" style={{ flexShrink: 0 }} />
          <span>{t.schemes.disclaimer}</span>
        </div>

        <div className="filter-bar">
          <div className="chip-group">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${selectedCat === cat ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {filtered.map((sch) => (
            <div
              key={sch._id}
              className="card card-xl card-hover"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="badge badge-emerald">{pick(sch.category)}</span>
                  <Award size={20} color="#047857" />
                </div>
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.14rem', color: 'var(--forest-950)' }}>
                  {pick(sch.name)}
                </h3>
                <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--ink-600)' }}>
                  {pick(sch.description)}
                </p>

                <div
                  style={{
                    background: 'var(--surface-50)',
                    border: '1px solid var(--border-200)',
                    borderRadius: '14px',
                    padding: '0.85rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.83rem', color: 'var(--forest-900)', marginBottom: '0.25rem' }}>
                    {t.schemes.eligibility}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-700)' }}>
                    {pick(sch.eligibility)}
                  </p>
                </div>

                <div
                  style={{
                    background: 'var(--emerald-50)',
                    border: '1px solid var(--emerald-200)',
                    borderRadius: '14px',
                    padding: '0.85rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontWeight: 700,
                      fontSize: '0.83rem',
                      color: 'var(--forest-900)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    <CheckCircle2 size={15} />
                    {t.schemes.benefits}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-700)' }}>
                    {pick(sch.benefits)}
                  </p>
                </div>
              </div>

              <a
                href={sch.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
                style={{ alignSelf: 'flex-start' }}
              >
                {t.schemes.applyLink}
                <ExternalLink size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
