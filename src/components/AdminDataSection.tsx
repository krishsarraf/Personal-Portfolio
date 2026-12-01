import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { motion } from 'motion/react';
import {
  auth,
  type ContactMessageRecord,
  type ContactSource,
  type ContactStatus,
  deleteContactMessage,
  googleProvider,
  OWNER_EMAIL,
  subscribeContactMessages,
  updateContactMessageStatus,
} from '../lib/firebase';

interface UnifiedRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  source: ContactSource;
  status: ContactStatus;
  createdAtIso: string;
  origin: 'firestore' | 'server' | 'synced';
}

function formatDate(iso: string): string {
  if (!iso) return 'Just now';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Just now';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

interface AdminDataSectionProps {
  open: boolean;
  onClose: () => void;
}

export function AdminDataSection({ open, onClose }: AdminDataSectionProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [adminToken, setAdminToken] = useState<string>('');
  const [adminUser, setAdminUser] = useState<string>('');
  const [googleUser, setGoogleUser] = useState<User | null>(auth.currentUser);

  const [serverRecords, setServerRecords] = useState<UnifiedRecord[]>([]);
  const [firestoreRecords, setFirestoreRecords] = useState<UnifiedRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | ContactStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const isGoogleOwner =
    Boolean(googleUser?.emailVerified) &&
    googleUser?.email?.toLowerCase() === OWNER_EMAIL.toLowerCase();

  const isAuthenticated = Boolean(adminToken) || isGoogleOwner;

  const fetchServerInquiries = useCallback(async (token: string) => {
    if (!token) return;
    setLoadingData(true);
    setDataError('');
    try {
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setAdminToken('');
        setAdminUser('');
        return;
      }
      if (!res.ok) throw new Error('Failed to load backend records.');
      const data = (await res.json()) as {
        inquiries?: Array<{
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          source: ContactSource;
          status: ContactStatus;
          createdAt: string;
        }>;
      };
      const items = (data.inquiries ?? []).map((item) => ({
        id: item.id,
        name: item.name,
        email: item.email,
        subject: item.subject,
        message: item.message,
        source: item.source,
        status: item.status,
        createdAtIso: item.createdAt,
        origin: 'server' as const,
      }));
      setServerRecords(items);
    } catch {
      setDataError('Could not fetch stored backend records.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!adminToken) return;
    void (async () => {
      try {
        const res = await fetch('/api/admin/session', {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (!res.ok) {
          setAdminToken('');
          setAdminUser('');
          return;
        }
        const data = (await res.json()) as { username?: string };
        setAdminUser(data.username || 'admin');
        await fetchServerInquiries(adminToken);
      } catch {
        // leave token unset on network failure
      }
    })();
  }, [adminToken, fetchServerInquiries]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setGoogleUser(nextUser);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!open) return;
    setLoginError('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!isGoogleOwner) {
      setFirestoreRecords([]);
      return;
    }
    const unsub = subscribeContactMessages(
      (items: ContactMessageRecord[]) => {
        setFirestoreRecords(
          items.map((item) => ({
            id: item.id,
            name: item.name,
            email: item.email,
            subject: item.subject,
            message: item.message,
            source: item.source,
            status: item.status,
            createdAtIso: item.createdAt
              ? item.createdAt.toDate().toISOString()
              : '',
            origin: 'firestore' as const,
          }))
        );
      },
      () => {
        setDataError('Unable to read Firestore records for this account.');
      }
    );
    return () => unsub();
  }, [isGoogleOwner]);

  const mergedRecords = useMemo(() => {
    const byId = new Map<string, UnifiedRecord>();
    for (const item of serverRecords) {
      byId.set(item.id, item);
    }
    for (const item of firestoreRecords) {
      const existing = byId.get(item.id);
      byId.set(item.id, {
        ...item,
        origin: existing ? 'synced' : 'firestore',
      });
    }
    return Array.from(byId.values()).sort((a, b) =>
      b.createdAtIso.localeCompare(a.createdAtIso)
    );
  }, [serverRecords, firestoreRecords]);

  const filteredRecords = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return mergedRecords.filter((item) => {
      if (filterStatus !== 'all' && item.status !== filterStatus) return false;
      if (!term) return true;
      return (
        item.name.toLowerCase().includes(term) ||
        item.email.toLowerCase().includes(term) ||
        item.subject.toLowerCase().includes(term) ||
        item.message.toLowerCase().includes(term)
      );
    });
  }, [mergedRecords, filterStatus, searchTerm]);

  const stats = useMemo(
    () => ({
      total: mergedRecords.length,
      newCount: mergedRecords.filter((r) => r.status === 'new').length,
      readCount: mergedRecords.filter((r) => r.status === 'read').length,
      repliedCount: mergedRecords.filter((r) => r.status === 'replied').length,
    }),
    [mergedRecords]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loggingIn) return;
    if (!username.trim() || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const rawText = await res.text();
      let data: { token?: string; username?: string; error?: string } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as {
            token?: string;
            username?: string;
            error?: string;
          };
        } catch {
          data = {};
        }
      }
      if (!res.ok || !data.token) {
        if (res.status === 404) {
          setLoginError(
            'Authentication route (/api/admin/login) is not active on this host yet. Redeploy with netlify/functions included, or use Sign in with Google below.'
          );
        } else {
          setLoginError(data.error || 'Invalid username or password.');
        }
        return;
      }
      setAdminToken(data.token);
      setAdminUser(data.username || username.trim());
      setUsername('');
      setPassword('');
      await fetchServerInquiries(data.token);
    } catch {
      setLoginError(
        'Unable to reach authentication server. Try Sign in with Google below.'
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoginError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/unauthorized-domain') {
        setLoginError(
          `Add "${window.location.hostname}" to Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/popup-closed-by-user') {
        setLoginError('Google sign-in popup was closed before completing.');
      } else {
        setLoginError('Google sign-in was canceled or blocked.');
      }
    }
  };

  const handleLogout = async () => {
    setAdminToken('');
    setAdminUser('');
    setServerRecords([]);
    setDataError('');
    if (googleUser) {
      await signOut(auth);
    }
  };

  const handleStatusChange = async (
    record: UnifiedRecord,
    nextStatus: ContactStatus
  ) => {
    setDataError('');
    if (adminToken && (record.origin === 'server' || record.origin === 'synced')) {
      try {
        const res = await fetch(`/api/admin/inquiries/${record.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ status: nextStatus }),
        });
        if (res.ok) {
          setServerRecords((prev) =>
            prev.map((item) =>
              item.id === record.id ? { ...item, status: nextStatus } : item
            )
          );
        }
      } catch {
        setDataError('Failed to update backend record status.');
      }
    }
    if (
      isGoogleOwner &&
      (record.origin === 'firestore' || record.origin === 'synced')
    ) {
      try {
        await updateContactMessageStatus(record.id, nextStatus);
      } catch {
        setDataError('Failed to update Firestore record status.');
      }
    }
  };

  const handleDelete = async (record: UnifiedRecord) => {
    setDataError('');
    if (adminToken && (record.origin === 'server' || record.origin === 'synced')) {
      try {
        const res = await fetch(`/api/admin/inquiries/${record.id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (res.ok) {
          setServerRecords((prev) =>
            prev.filter((item) => item.id !== record.id)
          );
        }
      } catch {
        setDataError('Failed to delete backend record.');
      }
    }
    if (
      isGoogleOwner &&
      (record.origin === 'firestore' || record.origin === 'synced')
    ) {
      try {
        await deleteContactMessage(record.id);
      } catch {
        setDataError('Failed to delete Firestore record.');
      }
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(mergedRecords, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'krish-portfolio-backend-data.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 dark:bg-[#07090F]/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
    >
      <section
        id="admin"
        onClick={(e) => e.stopPropagation()}
        className={
          isAuthenticated
            ? 'w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6] text-[#111111] dark:text-[#F5F2EB]'
            : 'w-full max-w-md bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-7 shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6] text-[#111111] dark:text-[#F5F2EB]'
        }
      >
        {!isAuthenticated ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b-2 border-[#111111] dark:border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#2563EB] border-2 border-[#111111] flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-code text-[11px] font-bold tracking-[0.14em] uppercase text-[#2563EB] dark:text-[#60A5FA]">
                    Restricted Access
                  </p>
                  <h2
                    id="admin-modal-title"
                    className="font-heading text-xl font-black text-[#111111] dark:text-[#F5F2EB]"
                  >
                    Admin Login
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close admin login"
                className="w-9 h-9 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="admin-username"
                  className="block font-mono-code text-xs font-bold text-[#111111] dark:text-[#E2E8F0] mb-1.5"
                >
                  Username
                </label>
                <input
                  id="admin-username"
                  type="text"
                  aria-label="Admin username"
                  autoComplete="username"
                  autoFocus
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-3.5 py-2.5 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block font-mono-code text-xs font-bold text-[#111111] dark:text-[#E2E8F0] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    aria-label="Admin password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] pl-3.5 pr-10 py-2.5 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52525B] dark:text-[#94A3B8] hover:text-[#111111] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5]" role="alert">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-65 text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-sm font-bold px-4 py-2.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {loggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{loggingIn ? 'Checking...' : 'Login'}</span>
              </button>
            </form>

            <div className="pt-4 border-t-2 border-[#111111]/15 dark:border-white/15 space-y-2.5">
              {googleUser && !isGoogleOwner ? (
                <div className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-3 text-xs space-y-2">
                  <p className="font-medium text-[#27272A] dark:text-[#CBD5E1]">
                    Signed in as <strong>{googleUser.email}</strong>. Only{' '}
                    <strong>{OWNER_EMAIL}</strong> has owner admin access.
                  </p>
                  <button
                    type="button"
                    onClick={() => void signOut(auth)}
                    className="inline-flex items-center gap-1.5 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] border-2 border-[#111111] px-3 py-1 font-bold text-[#111111] dark:text-[#F5F2EB] dark:hover:text-[#111111] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Switch Account</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleGoogleSignIn()}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FEF08A] hover:bg-[#FEF9C3] text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-xs font-bold px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>Sign in with Google ({OWNER_EMAIL})</span>
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-[#111111] dark:border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4ADE80] border-2 border-[#111111] flex items-center justify-center shrink-0">
                  <ShieldCheck
                    className="w-5 h-5 text-[#111111]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-mono-code text-[11px] font-bold tracking-[0.14em] uppercase text-[#16A34A] dark:text-[#4ADE80]">
                    Signed in as{' '}
                    {isGoogleOwner ? googleUser?.email : adminUser || 'admin'}
                  </p>
                  <h2
                    id="admin-modal-title"
                    className="font-heading text-xl font-black text-[#111111] dark:text-[#F5F2EB]"
                  >
                    Backend Data Explorer
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {!isGoogleOwner && (
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="inline-flex items-center gap-1.5 bg-[#F4F0E6] dark:bg-[#121520] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-xs font-bold text-[#111111] dark:text-[#F5F2EB] px-3 py-2 transition-colors cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>Sync Cloud Firestore</span>
                  </button>
                )}
                {adminToken && (
                  <button
                    type="button"
                    onClick={() => void fetchServerInquiries(adminToken)}
                    className="inline-flex items-center gap-1.5 bg-[#F4F0E6] dark:bg-[#121520] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-xs font-bold text-[#111111] dark:text-[#F5F2EB] px-3 py-2 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Refresh</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleExportJson}
                  disabled={mergedRecords.length === 0}
                  className="inline-flex items-center gap-1.5 bg-[#F4F0E6] dark:bg-[#121520] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] disabled:opacity-50 border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-xs font-bold text-[#111111] dark:text-[#F5F2EB] px-3 py-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="inline-flex items-center gap-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-bold text-white border-2 border-[#111111] px-3.5 py-2 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Logout</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close backend data explorer"
                  className="w-8 h-8 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Total Stored', value: stats.total, color: 'text-[#111111] dark:text-[#F5F2EB]' },
                { label: 'New', value: stats.newCount, color: 'text-[#2563EB] dark:text-[#60A5FA]' },
                { label: 'Read', value: stats.readCount, color: 'text-[#52525B] dark:text-[#94A3B8]' },
                {
                  label: 'Replied',
                  value: stats.repliedCount,
                  color: 'text-[#16A34A] dark:text-[#4ADE80]',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 px-4 py-3"
                >
                  <span className="block font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#52525B] dark:text-[#94A3B8]">
                    {stat.label}
                  </span>
                  <span
                    className={`font-heading text-2xl font-black tabular-nums ${stat.color}`}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'new', 'read', 'replied'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setFilterStatus(status)}
                    className={`px-3 py-1.5 border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-xs font-bold capitalize transition-colors cursor-pointer ${
                      filterStatus === status
                        ? 'bg-[#FEF08A] text-[#111111] shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#3B82F6]'
                        : 'bg-white dark:bg-[#121520] text-[#111111] dark:text-[#F5F2EB] hover:bg-[#F4F0E6] dark:hover:bg-[#242B3D]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="w-3.5 h-3.5 text-[#52525B] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, email, subject..."
                  className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] pl-9 pr-3 py-2 text-xs font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none"
                />
              </div>
            </div>

            {dataError && (
              <p className="text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5]" role="alert">
                {dataError}
              </p>
            )}

            {/* Records List */}
            {loadingData && mergedRecords.length === 0 ? (
              <div className="py-10 flex items-center justify-center gap-2 text-sm font-semibold text-[#52525B] dark:text-[#94A3B8]">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Loading backend records...</span>
              </div>
            ) : filteredRecords.length === 0 ? (
              <div className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-8 text-center text-sm font-medium text-[#52525B] dark:text-[#94A3B8]">
                {mergedRecords.length === 0
                  ? 'No stored inquiries yet. Submit a message in the contact form above to see it stored here.'
                  : 'No records match your current filter.'}
              </div>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {filteredRecords.map((record) => (
                  <div
                    key={record.id}
                    className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-black text-[#111111] dark:text-[#F5F2EB]">
                          {record.subject}
                        </h4>
                        <p className="text-xs font-medium text-[#3F3F46] dark:text-[#CBD5E1]">
                          {record.name} ·{' '}
                          <a
                            href={`mailto:${record.email}`}
                            className="text-[#2563EB] dark:text-[#60A5FA] font-bold hover:underline"
                          >
                            {record.email}
                          </a>{' '}
                          ·{' '}
                          <span>
                            {record.source === 'hire_modal'
                              ? 'Hire Modal'
                              : 'Contact Form'}
                          </span>{' '}
                          · <span>{formatDate(record.createdAtIso)}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${record.subject}`}
                          value={record.status}
                          onChange={(e) =>
                            void handleStatusChange(
                              record,
                              e.target.value as ContactStatus
                            )
                          }
                          className="bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 px-2.5 py-1 text-xs font-bold text-[#111111] dark:text-[#F5F2EB] outline-none focus:border-[#2563EB] dark:focus:border-[#FEF08A]"
                        >
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDelete(record)}
                          aria-label={`Delete record from ${record.name}`}
                          className="p-1.5 bg-white dark:bg-[#1B2030] hover:bg-[#FEE2E2] dark:hover:bg-[#7F1D1D] border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-[#111111] dark:text-[#F5F2EB] hover:text-[#DC2626] dark:hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#27272A] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-wrap">
                      {record.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </section>
    </div>
  );
}
