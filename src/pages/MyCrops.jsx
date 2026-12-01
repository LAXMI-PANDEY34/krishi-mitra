import { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { getLocalizedText } from '../data/translations.js';

/**
 * Displays all registered crops with a season filter and delete option.
 */
export default function MyCrops({ crops, onDeleteCrop, onNavigate, language, t }) {
  const [seasonFilter, setSeasonFilter] = useState('all');

  const filteredCrops =
    seasonFilter === 'all'
      ? crops
      : crops.filter((crop) => crop.season === seasonFilter);

  const columns = [
    {
      key: 'name',
      header: t.crops.columns.name,
      render: (row) => (
        <span className="font-semibold text-green-950">
          {getLocalizedText(row.name, language)}
        </span>
      ),
    },
    {
      key: 'season',
      header: t.crops.columns.season,
      render: (row) => t.crops.seasons[row.season] || row.season,
    },
    {
      key: 'area',
      header: t.crops.columns.area,
      render: (row) => `${row.area} ${t.dashboard.acres}`,
    },
    {
      key: 'sowingDate',
      header: t.crops.columns.sowingDate,
    },
    {
      key: 'status',
      header: t.crops.columns.status,
      render: (row) => (
        <StatusBadge
          status={row.status}
          label={t.crops.statuses[row.status] || row.status}
        />
      ),
    },
    {
      key: 'actions',
      header: t.crops.columns.actions,
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => onDeleteCrop(row.id)}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>{t.crops.deleteConfirm}</span>
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-green-950">{t.crops.title}</h2>
          <p className="text-sm text-slate-600">{t.crops.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value)}
            className="rounded-xl border border-green-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-green-500 focus:outline-none"
            aria-label={t.crops.columns.season}
          >
            <option value="all">{t.crops.filterAll}</option>
            <option value="kharif">{t.crops.seasons.kharif}</option>
            <option value="rabi">{t.crops.seasons.rabi}</option>
            <option value="zaid">{t.crops.seasons.zaid}</option>
          </select>

          <button
            type="button"
            onClick={() => onNavigate('add-crop')}
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-green-700"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t.nav.addCrop}</span>
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={filteredCrops}
        emptyMessage={t.crops.addFirst}
      />
    </div>
  );
}
