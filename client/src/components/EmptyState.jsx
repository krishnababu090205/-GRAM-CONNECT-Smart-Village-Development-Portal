export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div
      className="card card-xl"
      style={{
        textAlign: 'center',
        padding: '3rem 1.5rem',
        background: 'linear-gradient(180deg, var(--white) 0%, var(--mint-25) 100%)',
      }}
    >
      <div style={{ margin: '0 auto 1rem', width: 72, height: 72 }}>
        <svg viewBox="0 0 80 80" fill="none" style={{ width: '100%', height: '100%' }} aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="2" />
          <path
            d="M28 49C28 36 35 28 49 27C48 41 41 49 28 49Z"
            fill="#d1fae5"
            stroke="#059669"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="51" r="8" fill="#ffffff" stroke="#065f46" strokeWidth="2" />
          <path d="M57 57L62 62" stroke="#065f46" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <h3 style={{ margin: '0 0 0.45rem', color: 'var(--forest-950)' }}>{title}</h3>
      <p style={{ margin: '0 auto 1.25rem', maxWidth: '420px', color: 'var(--ink-600)', fontSize: '0.93rem' }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-outline btn-sm" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
