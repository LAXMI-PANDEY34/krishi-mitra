import { useEffect, useState } from 'react';
import { AlertCircle, Sprout } from 'lucide-react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import { initialActivities, initialCrops, initialExpenses } from './data/sampleData.js';
import { translations } from './data/translations.js';
import { isSupabaseConfigured, supabase } from './lib/supabaseClient.js';
import Activities from './pages/Activities.jsx';
import AddCrop from './pages/AddCrop.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Expenses from './pages/Expenses.jsx';
import MyCrops from './pages/MyCrops.jsx';

const PAGE_TITLE_KEY = {
  dashboard: 'dashboard',
  'my-crops': 'myCrops',
  'add-crop': 'addCrop',
  expenses: 'expenses',
  activities: 'activities',
};

export default function App() {
  const [language, setLanguage] = useState('en');
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [session, setSession] = useState(null);
  const [loadingSession, setLoadingSession] = useState(isSupabaseConfigured);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const [justLoggedOut, setJustLoggedOut] = useState(false);

  const [crops, setCrops] = useState(initialCrops);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [activities, setActivities] = useState(initialActivities);

  const t = translations[language];
  const headerTitle = t.nav[PAGE_TITLE_KEY[activePage]] || t.appName;

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return undefined;
    }

    let isMounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!isMounted) return;
      if (!error) {
        setSession(data.session ?? null);
      }
      setLoadingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession ?? null);

      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true);
      } else if (event === 'SIGNED_IN') {
        setJustLoggedOut(false);
        setLogoutError('');
      } else if (event === 'SIGNED_OUT') {
        setIsPasswordRecovery(false);
        setActivePage('dashboard');
        setSidebarOpen(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    if (!supabase) return;

    setLoggingOut(true);
    setLogoutError('');

    const { error } = await supabase.auth.signOut();
    setLoggingOut(false);

    if (error) {
      setLogoutError(error.message || t.auth.logoutError);
      return;
    }

    setJustLoggedOut(true);
  };

  const handleAddCrop = (newCrop) => {
    setCrops((prev) => [newCrop, ...prev]);
  };

  const handleDeleteCrop = (cropId) => {
    setCrops((prev) => prev.filter((item) => item.id !== cropId));
  };

  const handleAddExpense = (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (expenseId) => {
    setExpenses((prev) => prev.filter((item) => item.id !== expenseId));
  };

  const handleAddActivity = (newActivity) => {
    setActivities((prev) => [newActivity, ...prev]);
  };

  const handleDeleteActivity = (activityId) => {
    setActivities((prev) => prev.filter((item) => item.id !== activityId));
  };

  // Loading state while checking active Supabase session
  if (loadingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-green-50/40 px-4">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-green-100 bg-white px-8 py-6 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-white">
            <Sprout className="h-6 w-6 animate-pulse" />
          </div>
          <p className="text-sm font-medium text-green-900">{t.auth.checkingSession}</p>
        </div>
      </div>
    );
  }

  // Protected route gate: only authenticated users (not in recovery mode) can access dashboard
  if (!session || isPasswordRecovery) {
    return (
      <AuthPage
        language={language}
        onToggleLanguage={setLanguage}
        t={t}
        isPasswordRecovery={isPasswordRecovery}
        onRecoveryComplete={() => setIsPasswordRecovery(false)}
        initialMessage={justLoggedOut ? t.auth.success.loggedOut : ''}
      />
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case 'my-crops':
        return (
          <MyCrops
            crops={crops}
            onDeleteCrop={handleDeleteCrop}
            onNavigate={setActivePage}
            language={language}
            t={t}
          />
        );
      case 'add-crop':
        return <AddCrop onAddCrop={handleAddCrop} t={t} />;
      case 'expenses':
        return (
          <Expenses
            expenses={expenses}
            crops={crops}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
            language={language}
            t={t}
          />
        );
      case 'activities':
        return (
          <Activities
            activities={activities}
            crops={crops}
            onAddActivity={handleAddActivity}
            onDeleteActivity={handleDeleteActivity}
            language={language}
            t={t}
          />
        );
      case 'dashboard':
      default:
        return (
          <Dashboard
            crops={crops}
            expenses={expenses}
            activities={activities}
            language={language}
            t={t}
            onNavigate={setActivePage}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-green-50/40 text-slate-800">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userEmail={session.user?.email}
        onLogout={handleLogout}
        loggingOut={loggingOut}
        t={t}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={headerTitle}
          language={language}
          onToggleLanguage={setLanguage}
          onOpenSidebar={() => setSidebarOpen(true)}
          onLogout={handleLogout}
          loggingOut={loggingOut}
          t={t}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {logoutError && (
            <div
              role="alert"
              className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{logoutError}</span>
            </div>
          )}

          {renderPage()}
        </main>
      </div>
    </div>
  );
}
