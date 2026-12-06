import { useEffect, useState } from 'react';
import { BookOpen, Briefcase, Cpu, ExternalLink, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import SampleNoticeBanner from '../components/SampleNoticeBanner';

const typeMeta = {
  skill: { icon: Wrench, badge: 'badge-emerald', tone: 'icon-emerald' },
  ai: { icon: Cpu, badge: 'badge-forest', tone: 'icon-forest' },
  jobs: { icon: Briefcase, badge: 'badge-amber', tone: 'icon-amber' },
  learning: { icon: BookOpen, badge: 'badge-emerald', tone: 'icon-emerald' },
};

export default function YouthDevelopmentPage() {
  const { t, pick } = useLanguage();
  const [programs, setPrograms] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    api.getYouthPrograms().then((data) => setPrograms(data || []));
  }, []);

  const filtered = activeTab === 'all' ? programs : programs.filter((p) => p.type === activeTab);

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.youth.title}</h1>
          <p>{t.youth.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="tabs">
          {['all', 'skill', 'ai', 'jobs', 'learning'].map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              className={`tab-btn ${activeTab === tabKey ? 'active' : ''}`}
              onClick={() => setActiveTab(tabKey)}
            >
              {t.youth.tabs[tabKey]}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filtered.map((item) => {
            const meta = typeMeta[item.type] || typeMeta.skill;
            const IconComp = meta.icon;
            return (
              <div
                key={item._id}
                className="card card-xl card-hover"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <div className={`icon-box ${meta.tone}`}>
                      <IconComp size={21} />
                    </div>
                    <span className={`badge ${meta.badge}`}>
                      {t.youth.tabs[item.type] || item.type}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.08rem', color: 'var(--forest-950)' }}>
                    {pick(item.title)}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.91rem', color: 'var(--ink-600)' }}>
                    {pick(item.description)}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-200)', paddingTop: '0.85rem', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ color: 'var(--ink-500)' }}>{t.youth.duration}:</span>
                    <strong>{pick(item.duration)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ color: 'var(--ink-500)' }}>{t.youth.mode}:</span>
                    <strong>{pick(item.mode)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
                    <span style={{ color: 'var(--ink-500)' }}>{t.youth.provider}:</span>
                    <strong>{pick(item.provider)}</strong>
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                    style={{ width: '100%' }}
                  >
                    {t.youth.openResource}
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
