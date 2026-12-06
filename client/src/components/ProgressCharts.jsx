import { useLanguage } from '../context/LanguageContext';
import { ProgressBar } from './ProgressVisuals';

export function CategoryProgressChart({ projects = [] }) {
  const { t } = useLanguage();

  const grouped = projects.reduce((acc, p) => {
    const cat = p.category || 'Other';
    if (!acc[cat]) acc[cat] = { count: 0, totalProgress: 0, totalBudget: 0 };
    acc[cat].count += 1;
    acc[cat].totalProgress += Number(p.progress || 0);
    acc[cat].totalBudget += Number(p.budget || 0);
    return acc;
  }, {});

  const entries = Object.entries(grouped).map(([category, stats]) => ({
    category,
    avg: Math.round(stats.totalProgress / stats.count),
    count: stats.count,
    budgetLakhs: (stats.totalBudget / 100000).toFixed(1),
  }));

  return (
    <div className="card card-xl">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--forest-950)' }}>
          {t.dashboard.charts.categoryTitle}
        </h3>
        <span className="badge badge-emerald">Demo Data</span>
      </div>

      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {entries.map((item) => (
          <div key={item.category}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.84rem',
                marginBottom: '0.32rem',
              }}
            >
              <span style={{ fontWeight: 700, color: 'var(--ink-800)' }}>
                {t.projects.categories[item.category] || item.category}{' '}
                <span style={{ color: 'var(--ink-500)', fontWeight: 500 }}>({item.count})</span>
              </span>
              <span style={{ fontWeight: 800, color: 'var(--emerald-700)' }}>
                {item.avg}% • ₹{item.budgetLakhs}L
              </span>
            </div>
            <ProgressBar value={item.avg} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatusDonutChart({ projects = [] }) {
  const { t } = useLanguage();
  const total = projects.length || 1;
  const counts = {
    Completed: projects.filter((p) => p.status === 'Completed').length,
    'In Progress': projects.filter((p) => p.status === 'In Progress').length,
    Planned: projects.filter((p) => p.status === 'Planned').length,
    'On Hold': projects.filter((p) => p.status === 'On Hold').length,
  };

  const segments = [
    { key: 'Completed', color: '#059669', value: counts.Completed },
    { key: 'In Progress', color: '#064e3b', value: counts['In Progress'] },
    { key: 'Planned', color: '#34d399', value: counts.Planned },
    { key: 'On Hold', color: '#d97706', value: counts['On Hold'] },
  ];

  const size = 156;
  const stroke = 20;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  let cumulative = 0;

  return (
    <div className="card card-xl" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--forest-950)' }}>
          {t.dashboard.charts.statusTitle}
        </h3>
        <span className="badge badge-slate">{projects.length} Total</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: size, height: size }}>
          <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f3" strokeWidth={stroke} />
            {segments.map((seg) => {
              if (!seg.value) return null;
              const dash = (seg.value / total) * circ;
              const dashOffset = -cumulative;
              cumulative += dash;
              return (
                <circle
                  key={seg.key}
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={stroke}
                  strokeDasharray={`${dash} ${circ - dash}`}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <strong style={{ fontSize: '1.45rem', color: 'var(--forest-950)' }}>{projects.length}</strong>
            <span style={{ fontSize: '0.72rem', color: 'var(--ink-500)', fontWeight: 600 }}>Projects</span>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '0.55rem', minWidth: '175px' }}>
          {segments.map((seg) => (
            <div key={seg.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.86rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--ink-700)', fontWeight: 600 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: seg.color }} />
                {t.statuses[seg.key] || seg.key}
              </span>
              <strong style={{ color: 'var(--forest-950)' }}>{seg.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
