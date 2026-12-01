import { useState } from 'react';
import { IndianRupee, PlusCircle, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import { getLocalizedText } from '../data/translations.js';

const INITIAL_EXPENSE = {
  title: '',
  cropKey: 'general',
  category: 'seeds',
  amount: '',
  date: '',
};

/**
 * Expense tracker page with an add-expense form and expenses history table.
 */
export default function Expenses({ expenses, crops, onAddExpense, onDeleteExpense, language, t }) {
  const [form, setForm] = useState(INITIAL_EXPENSE);
  const [error, setError] = useState('');

  const totalSpent = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = form.title.trim();
    const numericAmount = Number(form.amount);

    if (!trimmedTitle || !numericAmount || numericAmount <= 0 || !form.date) {
      setError(t.expenses.validationError);
      return;
    }

    const matchedCrop = crops.find((c) => c.id === form.cropKey);
    const cropName = matchedCrop ? matchedCrop.name : { en: 'General Farm', hi: 'सामान्य खेत खर्च' };

    onAddExpense({
      id: `exp-${Date.now()}`,
      title: trimmedTitle,
      cropName,
      category: form.category,
      amount: numericAmount,
      date: form.date,
    });

    setForm(INITIAL_EXPENSE);
  };

  const columns = [
    {
      key: 'title',
      header: t.expenses.columns.title,
      render: (row) => (
        <span className="font-semibold text-slate-800">
          {getLocalizedText(row.title, language)}
        </span>
      ),
    },
    {
      key: 'cropName',
      header: t.expenses.columns.crop,
      render: (row) => getLocalizedText(row.cropName, language),
    },
    {
      key: 'category',
      header: t.expenses.columns.category,
      render: (row) => (
        <span className="inline-flex rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-800 ring-1 ring-green-200">
          {t.expenses.categories[row.category] || row.category}
        </span>
      ),
    },
    {
      key: 'date',
      header: t.expenses.columns.date,
    },
    {
      key: 'amount',
      header: t.expenses.columns.amount,
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-green-900">
          ₹{Number(row.amount).toLocaleString('en-IN')}
        </span>
      ),
    },
    {
      key: 'actions',
      header: t.expenses.columns.actions,
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => onDeleteExpense(row.id)}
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
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-green-950">{t.expenses.title}</h2>
          <p className="text-sm text-slate-600">{t.expenses.subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-green-200 bg-white px-4 py-2.5 shadow-xs">
          <IndianRupee className="h-4 w-4 text-green-700" />
          <span className="text-xs font-medium text-slate-500">{t.expenses.totalLabel}:</span>
          <span className="text-base font-bold text-green-900">
            ₹{totalSpent.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Add Expense Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-green-100 bg-white p-5 shadow-xs"
      >
        <h3 className="text-base font-bold text-green-950">{t.expenses.addTitle}</h3>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.expenses.itemTitle}
            </label>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder={t.expenses.itemPlaceholder}
              className="w-full rounded-xl border border-green-200 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.expenses.crop}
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
              {t.expenses.category}
            </label>
            <select
              value={form.category}
              onChange={handleChange('category')}
              className="w-full rounded-xl border border-green-200 bg-white px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            >
              {Object.entries(t.expenses.categories).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.expenses.amount}
            </label>
            <input
              type="number"
              min="1"
              value={form.amount}
              onChange={handleChange('amount')}
              placeholder={t.expenses.amountPlaceholder}
              className="w-full rounded-xl border border-green-200 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-end">
          <div className="w-full sm:w-52">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              {t.expenses.date}
            </label>
            <input
              type="date"
              value={form.date}
              onChange={handleChange('date')}
              className="w-full rounded-xl border border-green-200 px-3 py-2 text-sm focus:border-green-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-green-700"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t.expenses.submit}</span>
          </button>
        </div>
      </form>

      {/* Expenses Table */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-green-950">{t.expenses.listTitle}</h3>
        <DataTable columns={columns} rows={expenses} emptyMessage={t.expenses.empty} />
      </div>
    </div>
  );
}
