import { LogOut, Menu } from 'lucide-react';
import LanguageToggle from './LanguageToggle.jsx';

/**
 * Top bar showing mobile drawer trigger, active title, language switcher, and logout button.
 */
export default function Header({
  title,
  language,
  onToggleLanguage,
  onOpenSidebar,
  onLogout,
  loggingOut,
  t,
}) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-green-100 bg-white/95 px-4 py-3.5 backdrop-blur-sm sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="rounded-lg border border-green-200 p-2 text-green-800 hover:bg-green-50 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="truncate text-lg font-bold text-green-950 sm:text-xl">{title}</h1>
      </div>

      {/* Language Switcher + Logout */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="hidden text-xs font-medium text-slate-500 sm:inline">
          {t.languageLabel}:
        </span>
        <LanguageToggle
          language={language}
          onToggleLanguage={onToggleLanguage}
          label={t.languageLabel}
        />

        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="inline-flex items-center gap-1.5 rounded-xl border border-green-200 bg-white px-3 py-1.5 text-xs font-semibold text-green-800 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">{t.auth.logout}</span>
        </button>
      </div>
    </header>
  );
}
