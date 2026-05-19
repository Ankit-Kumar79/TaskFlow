/** Reusable statistics card for dashboard */
const StatCard = ({ title, value, subtitle, color = 'brand' }) => {
  const colors = {
    brand: 'bg-brand-50 text-brand-700',
    green: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    slate: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="card">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      {subtitle && (
        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${colors[color]}`}>
          {subtitle}
        </span>
      )}
    </div>
  );
};

export default StatCard;
