import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  FolderKanban,
  GraduationCap,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ADMIN_TOKEN_KEY, authApi, getApiErrorMessage } from '../../api/api';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProfileTab } from './admin/ProfileTab';
import { ProjectsTab } from './admin/ProjectsTab';
import { SkillsTab } from './admin/SkillsTab';
import { EducationTab } from './admin/EducationTab';

const TABS = [
  { id: 'profile', label: 'Profile & Resume', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'education', label: 'Education', icon: GraduationCap },
];

export function AdminPanel() {
  const { refetchAll, isRefreshing } = usePortfolio();

  const [token, setToken] = useState(() => {
    try {
      return window.localStorage.getItem(ADMIN_TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [authStatus, setAuthStatus] = useState(() => (token ? 'verifying' : 'loggedOut'));
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('profile');
  const [notice, setNotice] = useState(null);
  const noticeTimerRef = useRef(null);

  const clearToken = useCallback(() => {
    try {
      window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    } catch {
      // Ignore storage errors.
    }
    setToken('');
    setAuthStatus('loggedOut');
  }, []);

  const showNotice = useCallback((type, message) => {
    setNotice({ type, message });
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  // Verify stored JWT on mount
  useEffect(() => {
    if (!token || authStatus !== 'verifying') return;

    let cancelled = false;
    authApi
      .verify()
      .then(() => {
        if (!cancelled) setAuthStatus('authenticated');
      })
      .catch((err) => {
        if (cancelled) return;
        if (err?.response?.status === 401) {
          clearToken();
          setLoginError('Previous session expired. Please sign in again.');
        } else {
          // Server unreachable — drop back to login with a clear error message.
          setAuthStatus('loggedOut');
          setLoginError(getApiErrorMessage(err, 'Could not verify session with server.'));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, authStatus, clearToken]);

  const handleApiError = useCallback(
    (err, fallback) => {
      if (err?.response?.status === 401) {
        clearToken();
        setLoginError('Your session expired. Please sign in again.');
        return;
      }
      showNotice('error', getApiErrorMessage(err, fallback));
    },
    [clearToken, showNotice]
  );

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const data = await authApi.login(password);
      if (data?.token) {
        try {
          window.localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        } catch {
          // Ignore storage write errors.
        }
        setToken(data.token);
        setPassword('');
        setAuthStatus('authenticated');
        showNotice('success', 'Signed in. Any changes sync live across open windows.');
      } else {
        setLoginError('Server did not return a valid token.');
      }
    } catch (err) {
      setLoginError(getApiErrorMessage(err, 'Invalid password.'));
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    clearToken();
    setNotice(null);
    setLoginError('');
  };

  if (authStatus === 'verifying') {
    return (
      <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 p-6 text-center">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500 dark:text-indigo-400" />
        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Verifying admin session...
        </p>
      </div>
    );
  }

  // Windows-style Admin Login Screen
  if (authStatus !== 'authenticated') {
    return (
      <div className="flex h-full min-h-[340px] items-center justify-center p-5 sm:p-8">
        <div className="w-full max-w-sm rounded-2xl border border-slate-900/10 bg-white/75 p-6 text-center shadow-sm backdrop-blur-xl sm:p-7 dark:border-white/15 dark:bg-slate-900/65 dark:shadow-none">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-500 via-indigo-500 to-slate-800 text-white shadow-lg ring-1 ring-white/25">
            <ShieldCheck className="h-8 w-8" />
          </div>

          <h2 className="mt-4 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Admin Panel
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Enter your <code className="rounded bg-slate-900/[0.06] px-1 py-0.5 font-mono text-[11px] dark:bg-white/10">ADMIN_PASSWORD</code> to edit portfolio data.
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-3 text-left">
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin password"
                className="w-full rounded-xl border border-slate-900/15 bg-white/90 py-2.5 pl-9 pr-10 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-slate-950/70 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-900/[0.06] hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {loginError && (
              <div className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-left text-xs text-rose-700 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading || !password}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-700 hover:to-sky-700 disabled:cursor-not-allowed disabled:opacity-55"
            >
              {loginLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loginLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/75 px-4 py-3 dark:border-white/10 dark:bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-500 via-indigo-500 to-slate-800 text-white shadow-sm">
            <ShieldCheck className="h-[18px] w-[18px]" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              No-Code Portfolio Admin
            </h2>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
              Authenticated &bull; Live sync enabled
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refetchAll}
            disabled={isRefreshing}
            title="Re-fetch all data from MongoDB"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-white/15 dark:bg-white/[0.07] dark:text-slate-200 dark:hover:bg-white/15"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Sync</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-200 dark:hover:bg-rose-500/25"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Inline Toast Feedback */}
      {notice && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            notice.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200'
          }`}
        >
          {notice.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{notice.message}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5" role="tablist">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-900/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/15'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab Form & Entries */}
      <div>
        {activeTab === 'profile' && (
          <ProfileTab onNotify={showNotice} onApiError={handleApiError} />
        )}
        {activeTab === 'projects' && (
          <ProjectsTab onNotify={showNotice} onApiError={handleApiError} />
        )}
        {activeTab === 'skills' && (
          <SkillsTab onNotify={showNotice} onApiError={handleApiError} />
        )}
        {activeTab === 'education' && (
          <EducationTab onNotify={showNotice} onApiError={handleApiError} />
        )}
      </div>
    </div>
  );
}
