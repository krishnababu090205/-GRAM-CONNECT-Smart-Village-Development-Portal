import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_CATEGORIES } from '../data/sampleData';
import { api } from '../services/api';
import EmptyState from '../components/EmptyState';
import ProjectCard from '../components/ProjectCard';
import SampleNoticeBanner from '../components/SampleNoticeBanner';
import { SkeletonGrid } from '../components/SkeletonLoader';

export default function DevelopmentProjectsPage() {
  const { t, pick } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      api.getProjects().then((res) => {
        setProjects(res.data || []);
        setLoading(false);
      });
    }, 240);
    return () => clearTimeout(timer);
  }, []);

  const filtered = projects.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const text = `${pick(p.name)} ${pick(p.description)} ${p.category} ${pick(p.location)}`.toLowerCase();
    return matchesCat && text.includes(search.trim().toLowerCase());
  });

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{t.projects.title}</h1>
          <p>{t.projects.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '2.5rem' }}>
        <SampleNoticeBanner />

        <div className="filter-bar">
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              {t.projects.allCategories}
            </button>
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {t.projects.categories[cat] || cat}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 320px' }}>
            <Search
              size={16}
              color="#64748b"
              style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              aria-label={t.projects.searchPlaceholder}
              className="form-control"
              style={{ paddingLeft: '2.35rem', borderRadius: '999px' }}
              placeholder={t.projects.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <SkeletonGrid count={6} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title={t.projects.noResultsTitle}
            description={t.projects.noResultsDesc}
            actionLabel={t.projects.resetFilters}
            onAction={() => {
              setSelectedCategory('All');
              setSearch('');
            }}
          />
        ) : (
          <div className="grid-3">
            {filtered.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
