import { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import { getLocalizedText } from '../data/translations.js';

const INITIAL_ACTIVITY = {
  title: '',
  cropKey: 'general',
  type: 'irrigation',
  date: '',
  notes: '',
};

/**
 * Farm activities page for logging daily tasks and viewing the activity table.
 */
export default function Activities({
  activities,
  crops,
  onAddActivity,
  onDeleteActivity,
  language,
  t,
}) {
  const [form, setForm] = useState(INITIAL_ACTIVITY);
  const [error, setError] = useState('');

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = form.title.trim();

    if (!trimmedTitle || !form.date) {
      setError(t.activities.validationError);
      return;
    }

    const matchedCrop = crops.find((c) => c.id === form.cropKey);
    const cropName = matchedCrop ? matchedCrop.name : { en: 'General Farm', hi: 'सामान्य खेत कार्य' };

    onAddActivity({
      id: `act-${Date.now()}`,
      title: trimmedTitle,
      cropName,
      type: form.type,
      date: form.date,
      notes: form.notes.trim() || '-',
    });

    setForm(INITIAL_ACTIVITY);
  };

  const columns = [
    {
      key: 'title',
      header: t.activities.columns.title,
      render: (row) => (
        <span className="font-semibold text-slate-800">
          {getLocalizedText(row.title, language)}
        </span>
      ),
    },
    {
      key: 'cropName',
      header: t.activities.columns.crop,
      render: (row) => getLocalizedText(row.cropName, language),
    },
    {
      key: 'type',
      header: t.activities.columns.type,
      render: (row) => (
        <span className="inline-flex rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-800 ring-1 ring-green-200">
          {t.activities.types[row.type] || row.type}
        </span>
      ),
    },
    {
      key: 'date',
      header: t.activities.columns.date,
    },
    {
      key: 'notes',
      header: t.activities.columns.notes,
      render: (row) => (
        <span className="text-slate-600">{getLocalizedText(row.notes, language)}</span>
      ),
    },
    {
      key: 'actions',
      header: t.activities.columns.actions,
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => onDeleteActivity(row.id)}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>{t.crops.deleteConfirm}</span>
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-green-950">{t.activities.title}</h2>
        <p className="text-sm text-slate-600">{t.activities.subtitle}</p>
      </div>

      {/* Add Activity Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-green-100 bg-white p-5 shadow-xs"
      >
        <h3 className="text-base font-bold text-green-950">{t.activities.addTitle}</h3>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.activities.activityTitle}
            </label>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder={t.activities.activityPlaceholder}
              className="w-full rounded-xl border border-green-200 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.activities.crop}
            </label>
            <select
              value={form.cropKey}
              onChange={handleChange('cropKey')}
              className="w-full rounded-xl border border-green-200 bg-white px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            >
              <option value="general">{t.expenses.generalFarm}</option>
              {crops.map((crop) => (
                <option key={crop.id} value={crop.id}>
                  {getLocalizedText(crop.name, language)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.activities.type}
            </label>
            <select
              value={form.type}
              onChange={handleChange('type')}
              className="w-full rounded-xl border border-green-200 bg-white px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            >
              {Object.entries(t.activities.types).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.activities.date}
            </label>
            <input
              type="date"
              value={form.date}
              onChange={handleChange('date')}
              className="w-full rounded-xl border border-green-200 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.activities.notes}
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={form.notes}
                onChange={handleChange('notes')}
                placeholder={t.activities.notesPlaceholder}
                className="w-full rounded-xl border border-green-200 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-green-700"
              >
                <PlusCircle className="h-4 w-4" />
                <span>{t.activities.submit}</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Activities Table */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-green-950">{t.activities.listTitle}</h3>
        <DataTable columns={columns} rows={activities} emptyMessage={t.activities.empty} />
      </div>
    </div>
  );
}
