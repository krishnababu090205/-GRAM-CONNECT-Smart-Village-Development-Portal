export default function StatCard({ label, value, note, icon: Icon, tone = 'emerald' }) {
  const toneClass =
    tone === 'forest' ? 'icon-forest' : tone === 'amber' ? 'icon-amber' : 'icon-emerald';

  return (
    <div className="stat-card">
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {note && <div className="stat-note">{note}</div>}
      </div>
      {Icon && (
        <div className={`icon-box ${toneClass}`}>
          <Icon size={22} />
        </div>
      )}
    </div>
  );
}
