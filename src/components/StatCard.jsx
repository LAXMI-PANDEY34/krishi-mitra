/**
 * Reusable KPI summary card used on the Dashboard.
 */
export default function StatCard({ title, value, subtitle, icon: Icon, onClick }) {
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`group flex w-full items-start justify-between rounded-2xl border border-green-100 bg-white p-5 text-left shadow-xs transition-all ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md' : ''
      }`}
    >
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-green-950 sm:text-3xl">
          {value}
        </p>
        {subtitle && (
          <p className="mt-1.5 text-xs font-medium text-green-700">{subtitle}</p>
        )}
      </div>

      {Icon && (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700 transition-colors group-hover:bg-green-600 group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>
      )}
    </Tag>
  );
}
