export function SkeletonCard() {
  return (
    <div className="card" aria-hidden="true" style={{ display: 'grid', gap: '0.85rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="skeleton-line" style={{ width: '48px', height: '48px', borderRadius: '14px' }} />
        <div className="skeleton-line" style={{ width: '82px', height: '24px', borderRadius: '999px' }} />
      </div>
      <div className="skeleton-line" style={{ width: '40%' }} />
      <div className="skeleton-line" style={{ width: '85%', height: '18px' }} />
      <div className="skeleton-line" style={{ width: '100%' }} />
      <div className="skeleton-line" style={{ width: '75%' }} />
      <div className="skeleton-line" style={{ width: '100%', height: '10px', marginTop: '0.4rem' }} />
    </div>
  );
}

export function SkeletonGrid({ count = 3 }) {
  return (
    <div className="grid-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
