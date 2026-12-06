import { useState } from 'react';
import { Compass, MapPin, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function VillageMap({ landmarks = [], showRegionalEmbed = true }) {
  const { pick } = useLanguage();
  const [selected, setSelected] = useState(landmarks[0] || null);

  return (
    <div className="grid-2" style={{ alignItems: 'stretch' }}>
      {/* Interactive Custom Vector Valley Map */}
      <div
        className="card card-xl"
        style={{
          padding: '1.25rem',
          background: 'linear-gradient(155deg, #064e3b 0%, #047857 52%, #059669 100%)',
          color: '#ffffff',
          border: '1px solid rgba(167, 243, 208, 0.28)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '0.85rem',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.32rem 0.78rem',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.24)',
              fontSize: '0.76rem',
              fontWeight: 700,
            }}
          >
            <Compass size={14} />
            Interactive Village Map (Demo)
          </span>
          <span style={{ fontSize: '0.76rem', color: 'var(--emerald-100)' }}>
            Tap any pin to inspect zone
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '320px',
            borderRadius: '18px',
            overflow: 'hidden',
            background: 'linear-gradient(180deg, #ecfdf5 0%, #d1fae5 100%)',
            border: '1px solid rgba(255,255,255,0.35)',
          }}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            {/* Topographic contours */}
            <path d="M0,22 Q28,8 60,20 T100,15 L100,0 L0,0 Z" fill="#a7f3d0" opacity="0.7" />
            <path d="M0,34 Q35,20 70,30 T100,24" fill="none" stroke="#6ee7b7" strokeWidth="0.6" />
            <path d="M0,86 Q34,74 68,85 T100,80 L100,100 L0,100 Z" fill="#a7f3d0" opacity="0.65" />
            {/* Forest stream */}
            <path d="M0,62 Q36,52 60,65 T100,56" fill="none" stroke="#10b981" strokeWidth="2.4" opacity="0.45" />
            {/* Clean village pathways */}
            <path d="M7,48 L93,48" fill="none" stroke="#065f46" strokeWidth="1.8" strokeDasharray="3 2" opacity="0.5" />
            <path d="M51,14 L51,88" fill="none" stroke="#065f46" strokeWidth="1.6" strokeDasharray="2.5 2" opacity="0.45" />
          </svg>

          {landmarks.map((lm) => {
            const isSelected = selected?.id === lm.id;
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => setSelected(lm)}
                aria-label={`Select ${pick(lm.name)}`}
                style={{
                  position: 'absolute',
                  left: `${lm.x}%`,
                  top: `${lm.y}%`,
                  transform: isSelected ? 'translate(-50%, -50%) scale(1.08)' : 'translate(-50%, -50%)',
                  border: isSelected ? '2px solid #ffffff' : '1.5px solid #064e3b',
                  background: isSelected ? '#022c22' : '#059669',
                  color: '#ffffff',
                  borderRadius: '999px',
                  padding: '0.35rem 0.68rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.28rem',
                  boxShadow: isSelected
                    ? '0 0 0 6px rgba(16, 185, 129, 0.35), 0 8px 18px rgba(2, 44, 34, 0.35)'
                    : '0 4px 10px rgba(2, 44, 34, 0.22)',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.18s ease',
                  zIndex: isSelected ? 5 : 2,
                }}
              >
                <MapPin size={13} />
                <span>{lm.category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Location Inspector + Regional Map */}
      <div
        className="card card-xl"
        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
      >
        {selected && (
          <div
            style={{
              background: 'linear-gradient(135deg, var(--emerald-50), var(--white))',
              border: '1px solid var(--emerald-200)',
              borderRadius: '16px',
              padding: '1.15rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              <span className="badge badge-forest">{selected.category}</span>
              {selected.status && (
                <span className="badge badge-emerald">
                  <CheckCircle2 size={12} /> {selected.status}
                </span>
              )}
            </div>
            <h3 style={{ margin: '0.25rem 0 0.35rem', fontSize: '1.16rem', color: 'var(--forest-950)' }}>
              {pick(selected.name)}
            </h3>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem', color: 'var(--ink-600)' }}>
              {pick(selected.info)}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--emerald-700)', fontWeight: 700 }}>
              {selected.zone && <span>📍 {selected.zone}</span>}
              {selected.metric && <span>• {selected.metric}</span>}
            </div>
          </div>
        )}

        {/* Quick Landmark Selector Pills */}
        <div className="chip-group">
          {landmarks.map((lm) => (
            <button
              key={lm.id}
              type="button"
              className={`chip ${selected?.id === lm.id ? 'active' : ''}`}
              onClick={() => setSelected(lm)}
              style={{ fontSize: '0.76rem', padding: '0.35rem 0.72rem' }}
            >
              {lm.category}
            </button>
          ))}
        </div>

        {showRegionalEmbed && (
          <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border-200)', height: '160px' }}>
            <iframe
              title="ASR District Paderu Region Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=82.58%2C18.02%2C82.74%2C18.14&layer=mapnik"
              style={{ width: '100%', height: '100%', border: 0 }}
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
}
