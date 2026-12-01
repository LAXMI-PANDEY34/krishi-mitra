import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  Sprout,
} from 'lucide-react';
import LanguageToggle from '../components/LanguageToggle.jsx';
import { isSupabaseConfigured, missingEnvVars, supabase } from '../lib/supabaseClient.js';

/**
 * Authentication page for Login, Sign Up, Forgot Password, and Password Recovery.
 */
export default function AuthPage({
  language,
  onToggleLanguage,
  t,
  isPasswordRecovery,
  onRecoveryComplete,
  initialMessage,
}) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState(initialMessage || '');

  const activeMode = isPasswordRecovery ? 'recovery' : mode;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  };

  const getHeaderCopy = () => {
    switch (activeMode) {
      case 'signup':
        return { title: t.auth.signupTitle, subtitle: t.auth.signupSubtitle };
      case 'forgot':
        return { title: t.auth.forgotTitle, subtitle: t.auth.forgotSubtitle };
      case 'recovery':
        return { title: t.auth.recoveryTitle, subtitle: t.auth.recoverySubtitle };
      case 'login':
      default:
        return { title: t.auth.loginTitle, subtitle: t.auth.loginSubtitle };
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg(t.auth.configError);
      return;
    }

    const trimmedEmail = email.trim();

    if (activeMode === 'login') {
      if (!trimmedEmail || !password) {
        setErrorMsg(t.auth.errors.missingEmailOrPassword);
        return;
      }

      setSubmitting(true);
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });
      setSubmitting(false);

      if (error) {
        setErrorMsg(error.message || t.auth.errors.generic);
      }
      return;
    }

    if (activeMode === 'signup') {
      if (!trimmedEmail || !password) {
        setErrorMsg(t.auth.errors.missingEmailOrPassword);
        return;
      }
      if (password.length < 6) {
        setErrorMsg(t.auth.errors.passwordTooShort);
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg(t.auth.errors.passwordMismatch);
        return;
      }

      setSubmitting(true);
      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });
      setSubmitting(false);

      if (error) {
        setErrorMsg(error.message || t.auth.errors.generic);
        return;
      }

      if (data?.session) {
        setSuccessMsg(t.auth.success.signupLoggedIn);
      } else {
        setSuccessMsg(t.auth.success.signupCheckEmail);
        setPassword('');
        setConfirmPassword('');
      }
      return;
    }

    if (activeMode === 'forgot') {
      if (!trimmedEmail) {
        setErrorMsg(t.auth.errors.missingEmail);
        return;
      }

      setSubmitting(true);
      const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: window.location.origin,
      });
      setSubmitting(false);

      if (error) {
        setErrorMsg(error.message || t.auth.errors.generic);
        return;
      }

      setSuccessMsg(t.auth.success.resetSent);
      return;
    }

    if (activeMode === 'recovery') {
      if (password.length < 6) {
        setErrorMsg(t.auth.errors.passwordTooShort);
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg(t.auth.errors.passwordMismatch);
        return;
      }

      setSubmitting(true);
      const { error } = await supabase.auth.updateUser({ password });
      setSubmitting(false);

      if (error) {
        setErrorMsg(error.message || t.auth.errors.generic);
        return;
      }

      setSuccessMsg(t.auth.success.passwordUpdated);
      setPassword('');
      setConfirmPassword('');
      if (onRecoveryComplete) {
        onRecoveryComplete();
      }
    }
  };

  const { title, subtitle } = getHeaderCopy();

  return (
    <div className="flex min-h-screen flex-col justify-between bg-green-50/40 px-4 py-6 sm:px-6">
      {/* Top Bar with Brand & Language Switcher */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm">
            <Sprout className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-green-900">{t.appName}</p>
            <p className="text-xs text-green-600">{t.tagline}</p>
          </div>
        </div>

        <LanguageToggle
          language={language}
          onToggleLanguage={onToggleLanguage}
          label={t.languageLabel}
        />
      </div>

      {/* Auth Card */}
      <main className="mx-auto my-8 w-full max-w-md">
        <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-green-950">{title}</h1>
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p>{t.auth.configError}</p>
                {missingEnvVars.length > 0 && (
                  <p className="mt-1 font-mono text-xs text-red-800">
                    {t.auth.missingVarsLabel} {missingEnvVars.join(', ')}
                  </p>
                )}
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {activeMode !== 'recovery' && (
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  {t.auth.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.auth.emailPlaceholder}
                    className="w-full rounded-xl border border-green-200 py-2.5 pr-3.5 pl-10 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {activeMode !== 'forgot' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700">
                    {activeMode === 'recovery' ? t.auth.newPasswordLabel : t.auth.passwordLabel}
                  </label>
                  {activeMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-xs font-semibold text-green-700 hover:text-green-900 hover:underline"
                    >
                      {t.auth.forgotLink}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    autoComplete={activeMode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="w-full rounded-xl border border-green-200 py-2.5 pr-3.5 pl-10 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {(activeMode === 'signup' || activeMode === 'recovery') && (
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  {t.auth.confirmPasswordLabel}
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t.auth.confirmPasswordPlaceholder}
                    className="w-full rounded-xl border border-green-200 py-2.5 pr-3.5 pl-10 text-sm text-slate-800 focus:border-green-500 focus:ring-2 focus:ring-green-100 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
              className="mt-2 flex w-full items-center justify-center rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? t.auth.pleaseWait
                : activeMode === 'signup'
                  ? t.auth.signupButton
                  : activeMode === 'forgot'
                    ? t.auth.sendResetButton
                    : activeMode === 'recovery'
                      ? t.auth.updatePasswordButton
                      : t.auth.loginButton}
            </button>
          </form>

          {/* Mode switching links */}
          <div className="mt-6 border-t border-green-100 pt-4 text-center text-sm text-slate-600">
            {activeMode === 'login' && (
              <p>
                {t.auth.noAccount}{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-semibold text-green-700 hover:text-green-900 hover:underline"
                >
                  {t.auth.switchToSignup}
                </button>
              </p>
            )}

            {activeMode === 'signup' && (
              <p>
                {t.auth.hasAccount}{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-semibold text-green-700 hover:text-green-900 hover:underline"
                >
                  {t.auth.switchToLogin}
                </button>
              </p>
            )}

            {(activeMode === 'forgot' || activeMode === 'recovery') && (
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="font-semibold text-green-700 hover:text-green-900 hover:underline"
              >
                {t.auth.backToLogin}
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-slate-500">
        {t.appName} • {t.tagline}
      </footer>
    </div>
  );
}
