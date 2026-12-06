import { useEffect, useState } from 'react';
import { Building2, Droplets, GraduationCap, HeartPulse, Home, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sampleVillageInfo } from '../data/sampleData';
import { api } from '../services/api';
import SampleNoticeBanner from '../components/SampleNoticeBanner';
import StatCard from '../components/StatCard';
import VillageMap from '../components/VillageMap';

export default function AboutVillagePage() {
  const { t, pick } = useLanguage();
  const [village, setVillage] = useState(sampleVillageInfo);

  useEffect(() => {
    api.getVillageInfo().then((data) => {
      if (data) setVillage(data);
    });
  }, []);

  const stats = village.populationStats || sampleVillageInfo.populationStats;
  const facilities = village.facilities || sampleVillageInfo.facilities;
  const landmarks = village.landmarks || sampleVillageInfo.landmarks;
  const facilityIcons = [GraduationCap, HeartPulse, Building2, Droplets];

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.about.title}</h1>
          <p>{t.about.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="card card-xl" style={{ marginBottom: '2.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <h2 style={{ margin: 0, color: 'var(--forest-900)' }}>{pick(village.villageName)}</h2>
            <span className="badge badge-emerald">{pick(village.district)}</span>
          </div>
          <h3 style={{ margin: '0.25rem 0 0.6rem', fontSize: '1.08rem', color: 'var(--forest-950)' }}>
            {t.about.historyTitle}
          </h3>
          <p style={{ margin: 0, color: 'var(--ink-700)', lineHeight: 1.75 }}>
            {pick(village.history)}
          </p>
        </div>

        <h2 className="section-title" style={{ marginBottom: '1rem' }}>
          {t.about.demographicsTitle}
        </h2>
        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <StatCard label="Demo Households" value={stats.households} icon={Home} tone="emerald" />
          <StatCard label="Demo Population" value={stats.totalPopulation} icon={Users} tone="forest" />
          <StatCard label="Literacy Indicator" value={stats.literacyRate} icon={GraduationCap} tone="emerald" />
          <StatCard
            label="Youth Count"
            value={stats.youthCount}
            note={`F: ${stats.femalePopulation} | M: ${stats.malePopulation}`}
            icon={Users}
            tone="amber"
          />
        </div>

        <h2 className="section-title" style={{ marginBottom: '1rem' }}>
          {t.about.facilitiesTitle}
        </h2>
        <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
          {facilities.map((fac, idx) => {
            const IconComp = facilityIcons[idx % facilityIcons.length];
            return (
              <div key={fac.id || idx} className="card card-xl card-hover" style={{ display: 'flex', gap: '1rem' }}>
                <div className={`icon-box ${idx % 2 === 0 ? 'icon-emerald' : 'icon-forest'}`}>
                  <IconComp size={22} />
                </div>
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: '0.35rem' }}>
                    {pick(fac.type)}
                  </span>
                  <h3 style={{ margin: '0.15rem 0 0.35rem', fontSize: '1.06rem', color: 'var(--forest-950)' }}>
                    {pick(fac.name)}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--ink-600)', fontSize: '0.91rem' }}>
                    {pick(fac.details)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <h2 className="section-title" style={{ marginBottom: '1rem' }}>
          {t.about.mapTitle}
        </h2>
        <VillageMap landmarks={landmarks} showRegionalEmbed />
      </div>
    </div>
  );
}
