import { Activity, ArrowRight, IndianRupee, PlusCircle, Wheat } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { getLocalizedText } from '../data/translations.js';

/**
 * Main overview dashboard with summary cards and quick recent previews.
 */
export default function Dashboard({ crops, expenses, activities, language, t, onNavigate }) {
  const totalExpenseAmount = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-green-700 to-emerald-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">{t.dashboard.welcomeTitle}</h2>
          <p className="mt-1 max-w-2xl text-sm text-green-50">
            {t.dashboard.welcomeSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('add-crop')}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-green-800 shadow-xs transition-colors hover:bg-green-50"
        >
          <PlusCircle className="h-4 w-4" />
          <span>{t.dashboard.quickAddCrop}</span>
        </button>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title={t.dashboard.totalCrops}
          value={crops.length}
          subtitle={t.dashboard.totalCropsSub}
          icon={Wheat}
          onClick={() => onNavigate('my-crops')}
        />
        <StatCard
          title={t.dashboard.totalExpenses}
          value={`₹${totalExpenseAmount.toLocaleString('en-IN')}`}
          subtitle={t.dashboard.totalExpensesSub}
          icon={IndianRupee}
          onClick={() => onNavigate('expenses')}
        />
        <StatCard
          title={t.dashboard.recentActivities}
          value={activities.length}
          subtitle={t.dashboard.recentActivitiesSub}
          icon={Activity}
          onClick={() => onNavigate('activities')}
        />
      </section>

      {/* Recent Previews Grid */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Active Crops Preview */}
        <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-green-950">
              {t.dashboard.recentCropsTitle}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('my-crops')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:text-green-900"
            >
              <span>{t.dashboard.viewAllCrops}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {crops.slice(0, 4).map((crop) => (
              <div
                key={crop.id}
                className="flex items-center justify-between rounded-xl border border-green-50 bg-green-50/40 px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {getLocalizedText(crop.name, language)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.crops.seasons[crop.season]} • {crop.area} {t.dashboard.acres}
                  </p>
                </div>
                <StatusBadge
                  status={crop.status}
                  label={t.crops.statuses[crop.status] || crop.status}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities Preview */}
        <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-green-950">
              {t.dashboard.recentActivitiesTitle}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('activities')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:text-green-900"
            >
              <span>{t.nav.activities}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {activities.slice(0, 4).map((activity) => (
              <div
                key={activity.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-green-50 bg-green-50/40 px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {getLocalizedText(activity.title, language)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {getLocalizedText(activity.cropName, language)} •{' '}
                    {t.activities.types[activity.type] || activity.type}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-green-800 ring-1 ring-green-100">
                  {activity.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
