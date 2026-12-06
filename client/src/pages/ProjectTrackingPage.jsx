import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, IndianRupee, Search, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_STATUSES } from '../data/sampleData';
import { api } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';
import EmptyState from '../components/EmptyState';
import { ProgressBar } from '../components/ProgressVisuals';
import SampleNoticeBanner from '../components/SampleNoticeBanner';
import StatCard from '../components/StatCard';

export default function ProjectTrackingPage() {
  const { t, pick } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.getProjects().then((res) => setProjects(res.data || []));
  }, []);

  const filtered = projects.filter((p) => {
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const hay = `${pick(p.name)} ${p.category} ${pick(p.location)}`.toLowerCase();
    return matchesStatus && hay.includes(search.trim().toLowerCase());
  });

  const totalBudget = filtered.reduce((sum, p) => sum + Number(p.budget || 0), 0);
  const avgProgress = filtered.length
    ? Math.round(filtered.reduce((sum, p) => sum + Number(p.progress || 0), 0) / filtered.length)
    : 0;

  const getBadgeClass = (status) => {
    if (status === 'Completed') return 'badge-emerald';
    if (status === 'In Progress') return 'badge-forest';
    if (status === 'On Hold') return 'badge-red';
    return 'badge-amber';
  };

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.tracking.title}</h1>
          <p>{t.tracking.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="grid-3" style={{ marginBottom: '1.75rem' }}>
          <StatCard
            label={t.tracking.totalBudget}
            value={`₹${(totalBudget / 100000).toFixed(2)} L`}
            note="Demo Allocation"
            icon={IndianRupee}
            tone="emerald"
          />
          <StatCard
            label={t.tracking.avgProgress}
            value={<AnimatedCounter target={avgProgress} suffix="%" />}
            note={`${filtered.length} Initiatives`}
            icon={TrendingUp}
            tone="forest"
          />
          <StatCard
            label={t.statuses.Completed}
            value={<AnimatedCounter target={filtered.filter((p) => p.status === 'Completed').length} />}
            note="Demo Milestones"
            icon={CheckCircle2}
            tone="emerald"
          />
        </div>

        <div className="filter-bar">
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${statusFilter === 'All' ? 'active' : ''}`}
              onClick={() => setStatusFilter('All')}
            >
              {t.tracking.allStatuses}
            </button>
            {PROJECT_STATUSES.map((st) => (
              <button
                key={st}
                type="button"
                className={`chip ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {t.statuses[st] || st}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: '240px', flex: '0 1 290px' }}>
            <Search
              size={16}
              color="#64748b"
              style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: '2.35rem', borderRadius: '999px' }}
              placeholder={t.projects.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title={t.projects.noResultsTitle}
            description={t.projects.noResultsDesc}
            actionLabel={t.projects.resetFilters}
            onAction={() => {
              setStatusFilter('All');
              setSearch('');
            }}
          />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{t.tracking.projectName}</th>
                  <th>{t.tracking.category}</th>
                  <th>{t.tracking.budget}</th>
                  <th>{t.tracking.startDate}</th>
                  <th>{t.tracking.completionDate}</th>
                  <th>{t.tracking.status}</th>
                  <th style={{ minWidth: '175px' }}>{t.tracking.progress}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--forest-950)' }}>{pick(p.name)}</div>
                      {p.location && (
                        <div style={{ fontSize: '0.78rem', color: 'var(--ink-500)' }}>{pick(p.location)}</div>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-slate">
                        {t.projects.categories[p.category] || p.category}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700 }}>₹{Number(p.budget || 0).toLocaleString('en-IN')}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem' }}>
                        <Calendar size={14} color="#64748b" />
                        {p.startDate}
                      </span>
                    </td>
                    <td>{p.completionDate}</td>
                    <td>
                      <span className={`badge ${getBadgeClass(p.status)}`}>
                        {t.statuses[p.status] || p.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <ProgressBar value={p.progress} />
                        <strong style={{ fontSize: '0.84rem', minWidth: '38px' }}>{p.progress}%</strong>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
