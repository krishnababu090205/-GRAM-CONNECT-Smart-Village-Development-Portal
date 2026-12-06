import { Link } from 'react-router-dom';
import {
  Briefcase,
  Cpu,
  Droplets,
  GraduationCap,
  HeartPulse,
  MapPin,
  Route,
  Sprout,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProgressBar } from './ProgressVisuals';

const categoryIconMap = {
  'Digital Village': Cpu,
  'Drinking Water': Droplets,
  Education: GraduationCap,
  Healthcare: HeartPulse,
  Agriculture: Sprout,
  'Roads and Infrastructure': Route,
  Employment: Briefcase,
};

export default function ProjectCard({ project }) {
  const { t, pick } = useLanguage();
  const IconComp = categoryIconMap[project.category] || Sprout;

  const getStatusBadge = (status) => {
    if (status === 'Completed') return 'badge-emerald';
    if (status === 'In Progress') return 'badge-forest';
    if (status === 'On Hold') return 'badge-red';
    return 'badge-amber';
  };

  return (
    <article
      className="card card-xl card-hover"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.9rem',
          }}
        >
          <div className="icon-box icon-emerald">
            <IconComp size={20} />
          </div>
          <span className={`badge ${getStatusBadge(project.status)}`}>
            {t.statuses[project.status] || project.status}
          </span>
        </div>

        <div
          style={{
            fontSize: '0.76rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--emerald-700)',
            marginBottom: '0.25rem',
          }}
        >
          {t.projects.categories[project.category] || project.category}
        </div>
        <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.1rem', color: 'var(--forest-950)' }}>
          {pick(project.name)}
        </h3>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-600)' }}>
          {pick(project.description)}
        </p>
      </div>

      <div>
        {project.location && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.8rem',
              color: 'var(--ink-500)',
              marginBottom: '0.7rem',
            }}
          >
            <MapPin size={14} />
            <span>{pick(project.location)}</span>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.82rem',
            fontWeight: 700,
            marginBottom: '0.38rem',
          }}
        >
          <span style={{ color: 'var(--ink-600)' }}>{t.projects.progress}</span>
          <span style={{ color: 'var(--forest-900)' }}>{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.83rem',
            borderTop: '1px solid var(--border-200)',
            paddingTop: '0.85rem',
            marginTop: '0.95rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--ink-500)' }}>{t.projects.budget}: </span>
            <strong style={{ color: 'var(--forest-950)' }}>
              ₹{Number(project.budget || 0).toLocaleString('en-IN')}
            </strong>
          </div>
          <Link to="/tracking" style={{ color: 'var(--emerald-700)', fontWeight: 700 }}>
            {t.projects.viewInTracking} →
          </Link>
        </div>
      </div>
    </article>
  );
}
