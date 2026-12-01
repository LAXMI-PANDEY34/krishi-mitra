import { useState } from 'react';
import { CheckCircle2, Sprout } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  season: 'rabi',
  area: '',
  sowingDate: '',
  status: 'growing',
};

/**
 * Beginner-friendly form to add a new crop into app state.
 */
export default function AddCrop({ onAddCrop, t }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setError('');
    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const numericArea = Number(form.area);

    if (!trimmedName || !numericArea || numericArea <= 0 || !form.sowingDate) {
      setError(t.addCrop.validationError);
      return;
    }

    onAddCrop({
      id: `crop-${Date.now()}`,
      name: trimmedName,
      season: form.season,
      area: numericArea,
      sowingDate: form.sowingDate,
      status: form.status,
    });

    setForm(INITIAL_FORM);
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h2 className="text-xl font-bold text-green-950">{t.addCrop.title}</h2>
        <p className="text-sm text-slate-600">{t.addCrop.subtitle}</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
          <span>{t.addCrop.successMessage}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-green-100 bg-white p-6 shadow-xs"
      >
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            {t.addCrop.cropName}
          </label>
          <input
            type="text"
            value={form.name}
            onChange={handleChange('name')}
            placeholder={t.addCrop.cropNamePlaceholder}
            className="w-full rounded-xl border border-green-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              {t.addCrop.season}
            </label>
            <select
              value={form.season}
              onChange={handleChange('season')}
              className="w-full rounded-xl border border-green-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
            >
              <option value="kharif">{t.crops.seasons.kharif}</option>
              <option value="rabi">{t.crops.seasons.rabi}</option>
              <option value="zaid">{t.crops.seasons.zaid}</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              {t.addCrop.area}
            </label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={form.area}
              onChange={handleChange('area')}
              placeholder={t.addCrop.areaPlaceholder}
              className="w-full rounded-xl border border-green-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              {t.addCrop.sowingDate}
            </label>
            <input
              type="date"
              value={form.sowingDate}
              onChange={handleChange('sowingDate')}
              className="w-full rounded-xl border border-green-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              {t.addCrop.status}
            </label>
            <select
              value={form.status}
              onChange={handleChange('status')}
              className="w-full rounded-xl border border-green-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
            >
              <option value="growing">{t.crops.statuses.growing}</option>
              <option value="planned">{t.crops.statuses.planned}</option>
              <option value="harvested">{t.crops.statuses.harvested}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-green-700"
          >
            <Sprout className="h-4 w-4" />
            <span>{t.addCrop.submit}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_FORM);
              setError('');
              setSaved(false);
            }}
            className="rounded-xl border border-green-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-green-50"
          >
            {t.addCrop.reset}
          </button>
        </div>
      </form>
    </div>
  );
}
