const STATUS_STYLES = {
  growing: 'bg-green-100 text-green-800 border-green-200',
  harvested: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  planned: 'bg-amber-50 text-amber-800 border-amber-200',
};

/**
 * Reusable pill badge for crop status.
 */
export default function StatusBadge({ status, label }) {
  const classes = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${classes}`}>
      {label}
    </span>
  );
}
