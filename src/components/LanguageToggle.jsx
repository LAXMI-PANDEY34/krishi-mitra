import { Languages } from 'lucide-react';

/**
 * Reusable English / Hindi language toggle pill.
 */
export default function LanguageToggle({ language, onToggleLanguage, label }) {
  return (
    <div
      className="inline-flex items-center rounded-xl border border-green-200 bg-green-50/70 p-1"
      role="group"
      aria-label={label}
    >
      <Languages className="mx-1.5 h-4 w-4 text-green-700" />
      <button
        type="button"
        onClick={() => onToggleLanguage('en')}
        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
          language === 'en'
            ? 'bg-green-600 text-white shadow-xs'
            : 'text-green-800 hover:bg-green-100'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onToggleLanguage('hi')}
        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
          language === 'hi'
            ? 'bg-green-600 text-white shadow-xs'
            : 'text-green-800 hover:bg-green-100'
        }`}
      >
        हिं
      </button>
    </div>
  );
}
