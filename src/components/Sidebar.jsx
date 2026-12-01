import {
  Activity,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Sprout,
  Wheat,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', key: 'dashboard', icon: LayoutDashboard },
  { id: 'my-crops', key: 'myCrops', icon: Wheat },
  { id: 'add-crop', key: 'addCrop', icon: PlusCircle },
  { id: 'expenses', key: 'expenses', icon: IndianRupee },
  { id: 'activities', key: 'activities', icon: Activity },
];

/**
 * Responsive sidebar navigation (fixed on desktop, slide-over drawer on mobile).
 */
export default function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
  userEmail,
  onLogout,
  loggingOut,
  t,
}) {
  const handleSelect = (pageId) => {
    onNavigate(pageId);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-green-100 bg-white shadow-sm transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between border-b border-green-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm">
              <Sprout className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-green-900">
                {t.appName}
              </p>
              <p className="text-xs text-green-600">{t.tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-green-50 hover:text-green-700 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1.5 px-3 py-5" aria-label="Main Navigation">
          {NAV_ITEMS.map(({ id, key, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-green-50 hover:text-green-800'
                }`}
              >
                <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-green-600'}`} />
                <span>{t.nav[key]}</span>
              </button>
            );
          })}
        </nav>

        {/* Signed-in user + Logout footer */}
        <div className="space-y-2.5 border-t border-green-100 p-4">
          {userEmail && (
            <div className="rounded-xl bg-green-50 px-3.5 py-2.5 text-xs text-green-900">
              <p className="font-medium text-green-700">{t.auth.signedInAs}</p>
              <p className="mt-0.5 truncate font-semibold" title={userEmail}>
                {userEmail}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onLogout}
            disabled={loggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-200 px-3.5 py-2 text-xs font-semibold text-green-800 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            <span>{t.auth.logout}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
