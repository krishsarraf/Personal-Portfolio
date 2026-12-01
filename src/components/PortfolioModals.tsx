import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Inbox,
  Loader2,
  LogIn,
  LogOut,
  Trash2,
  X,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  auth,
  CONTACT_LIMITS,
  type ContactMessageRecord,
  type ContactStatus,
  deleteContactMessage,
  googleProvider,
  OWNER_EMAIL,
  submitContactMessage,
  subscribeContactMessages,
  updateContactMessageStatus,
} from '../lib/firebase';
import type { ProjectItem } from './ProjectsSection';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('UI/UX Design & Frontend');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    setSent(false);
    setSubmitting(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!CONTACT_LIMITS.emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share a brief overview of your project.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await submitContactMessage({
        name,
        email,
        subject: scope,
        message,
        source: 'hire_modal',
      });
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Unable to send inquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 dark:bg-[#07090F]/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 text-[#111111] dark:text-[#F5F2EB] shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5 pb-3 border-b-2 border-[#111111] dark:border-white/20">
          <div>
            <p className="font-mono-code text-xs font-bold tracking-[0.14em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-1">
              Start a Conversation
            </p>
            <h2
              id="contact-modal-title"
              className="font-heading text-2xl font-black text-[#111111] dark:text-[#F5F2EB]"
            >
              Work With Krish
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {sent ? (
          <div className="bg-[#FEF08A] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-6 text-center">
            <CheckCircle2
              className="w-9 h-9 text-[#111111] mx-auto mb-3"
              aria-hidden="true"
            />
            <h3 className="font-heading text-lg font-black text-[#111111] mb-1">
              Inquiry Sent
            </h3>
            <p className="text-sm font-medium text-[#111111]">
              Thanks for reaching out. I typically respond within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="cc-name"
                  className="block font-mono-code text-xs font-bold text-[#111111] dark:text-[#E2E8F0] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="cc-name"
                  type="text"
                  value={name}
                  maxLength={CONTACT_LIMITS.nameMax}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-3.5 py-2.5 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="cc-email"
                  className="block font-mono-code text-xs font-bold text-[#111111] dark:text-[#E2E8F0] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="cc-email"
                  type="email"
                  value={email}
                  maxLength={CONTACT_LIMITS.emailMax}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-3.5 py-2.5 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="cc-scope"
                className="block font-mono-code text-xs font-bold text-[#111111] dark:text-[#E2E8F0] mb-1.5"
              >
                Project Focus
              </label>
              <select
                id="cc-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-3.5 py-2.5 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] outline-none transition-colors"
              >
                <option>UI/UX Design &amp; Frontend</option>
                <option>Design System Architecture</option>
                <option>Full-Stack Web Application</option>
                <option>Product Audit &amp; Redesign</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="cc-msg"
                className="block font-mono-code text-xs font-bold text-[#111111] dark:text-[#E2E8F0] mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="cc-msg"
                rows={3}
                value={message}
                maxLength={CONTACT_LIMITS.messageMax}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Goals, timeline, and links..."
                className="w-full bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:bg-white dark:focus:bg-[#121520] focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-3.5 py-2.5 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors resize-none"
              />
            </div>

            {error && (
              <p className="text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5]" role="alert">
                {error}
              </p>
            )}

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-65 text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-sm font-bold px-6 py-2.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {submitting && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContact: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onContact,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 dark:bg-[#07090F]/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 text-[#111111] dark:text-[#F5F2EB] shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b-2 border-[#111111] dark:border-white/20">
          <div>
            <p className="text-xs font-mono-code font-bold text-[#2563EB] dark:text-[#60A5FA] mb-1">
              Case Study {project.number} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="font-heading text-2xl font-black text-[#111111] dark:text-[#F5F2EB]"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-9 h-9 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm font-medium text-[#27272A] dark:text-[#CBD5E1] leading-relaxed mb-5">
          {project.summary}
        </p>

        <div className="bg-[#FEF08A] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] px-4 py-3 mb-5">
          <span className="block font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-0.5">
            Measured Outcome
          </span>
          <span className="font-heading text-base font-black text-[#111111]">
            {project.outcome}
          </span>
        </div>

        <div className="space-y-4 text-sm mb-6">
          <div>
            <h3 className="font-black text-[#111111] dark:text-[#F5F2EB] mb-1">Role &amp; Stack</h3>
            <p className="text-[#3F3F46] dark:text-[#CBD5E1] font-medium">
              {project.role} — {project.stack.join(' · ')}
            </p>
          </div>
          <div>
            <h3 className="font-black text-[#111111] dark:text-[#F5F2EB] mb-1">UX Challenge</h3>
            <p className="text-[#3F3F46] dark:text-[#CBD5E1] font-medium leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div>
            <h3 className="font-black text-[#111111] dark:text-[#F5F2EB] mb-1">Solution</h3>
            <p className="text-[#3F3F46] dark:text-[#CBD5E1] font-medium leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-[#111111] dark:border-white/20">
          <button
            type="button"
            onClick={() => {
              onClose();
              onContact();
            }}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-sm font-bold px-5 py-2.5 transition-colors cursor-pointer"
          >
            Discuss a Similar Project
          </button>
        </div>
      </div>
    </div>
  );
}

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadCV: () => void;
}

export function AboutModal({ open, onClose, onDownloadCV }: AboutModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 dark:bg-[#07090F]/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
    >
      <div
        className="w-full max-w-xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 text-[#111111] dark:text-[#F5F2EB] shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b-2 border-[#111111] dark:border-white/20">
          <div>
            <p className="font-mono-code text-xs font-bold tracking-[0.14em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-1">
              About Me
            </p>
            <h2
              id="about-modal-title"
              className="font-heading text-2xl font-black text-[#111111] dark:text-[#F5F2EB]"
            >
              Krish Sarraf
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close about dialog"
            className="w-9 h-9 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-[#27272A] dark:text-[#CBD5E1] font-medium leading-relaxed mb-5">
          <p>
            I am{' '}
            <strong className="font-bold text-[#111111] dark:text-[#F5F2EB]">Krish Sarraf</strong>,
            a BITM student at{' '}
            <strong className="font-bold text-[#111111] dark:text-[#F5F2EB]">
              Birgunj Public College
            </strong>{' '}
            affiliated with Tribhuvan University. I have a background in
            Management with Computer Science and a strong interest in IT,
            technology, and digital innovation. I am a quick learner,
            hardworking, and always eager to improve my skills and knowledge.
          </p>
          <div className="bg-[#FEF08A] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] px-4 py-3">
            <p className="text-sm text-[#111111] leading-relaxed font-medium">
              <strong className="font-black uppercase mr-1">My Goal:</strong>
              To build a successful career in the IT industry, continuously
              expand my technical knowledge, and contribute to innovative
              technology-driven solutions.
            </p>
          </div>
        </div>

        <div className="space-y-3 border-t-2 border-[#111111] dark:border-white/20 pt-4 mb-6 text-sm">
          <div className="flex justify-between gap-4">
            <span className="font-bold text-[#111111] dark:text-[#F5F2EB]">
              Junior Assistant · Baudhika E-Learning Platform
            </span>
            <span className="font-mono-code font-bold text-[#52525B] dark:text-[#94A3B8] tabular-nums">
              2025 – 2026
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="font-bold text-[#111111] dark:text-[#F5F2EB]">
              Senior UI/UX Engineer · Independent
            </span>
            <span className="font-mono-code font-bold text-[#52525B] dark:text-[#94A3B8] tabular-nums">
              2024 – Present
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="font-bold text-[#111111] dark:text-[#F5F2EB]">
              Frontend Product Designer · Studio North
            </span>
            <span className="font-mono-code font-bold text-[#52525B] dark:text-[#94A3B8] tabular-nums">
              2022 – 2024
            </span>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onDownloadCV}
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-sm font-bold px-5 py-2.5 transition-colors cursor-pointer"
          >
            <span>Download Resume</span>
            <Download className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface InboxModalProps {
  open: boolean;
  onClose: () => void;
}

export function InboxModal({ open, onClose }: InboxModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const isOwner =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === OWNER_EMAIL.toLowerCase();

  useEffect(() => {
    if (!open || !authReady || !isOwner) {
      setMessages([]);
      return;
    }

    setLoadingMessages(true);
    setError('');
    const unsub = subscribeContactMessages(
      (items) => {
        setMessages(items);
        setLoadingMessages(false);
      },
      () => {
        setError('Unable to load inquiries. Verify your owner permissions.');
        setLoadingMessages(false);
      }
    );

    return () => unsub();
  }, [open, authReady, isOwner]);

  if (!open) return null;

  const handleSignIn = async () => {
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError('Sign-in was canceled or blocked.');
    }
  };

  const handleSignOut = async () => {
    setError('');
    await signOut(auth);
  };

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    try {
      await updateContactMessageStatus(id, status);
    } catch {
      setError('Failed to update inquiry status.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteContactMessage(id);
    } catch {
      setError('Failed to delete inquiry.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 dark:bg-[#07090F]/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inbox-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 text-[#111111] dark:text-[#F5F2EB] shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5 pb-3 border-b-2 border-[#111111] dark:border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2563EB] border-2 border-[#111111] flex items-center justify-center shrink-0">
              <Inbox className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-code text-xs font-bold tracking-[0.14em] uppercase text-[#2563EB] dark:text-[#60A5FA]">
                Owner Access
              </p>
              <h2
                id="inbox-modal-title"
                className="font-heading text-2xl font-black text-[#111111] dark:text-[#F5F2EB]"
              >
                Inquiry Inbox
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry inbox"
            className="w-9 h-9 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {!user ? (
          <div className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-7 text-center space-y-4">
            <p className="text-sm font-medium text-[#27272A] dark:text-[#CBD5E1] max-w-md mx-auto">
              Sign in with the owner Google account ({OWNER_EMAIL}) to read and
              manage submitted portfolio inquiries.
            </p>
            <button
              type="button"
              onClick={handleSignIn}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-sm font-bold px-5 py-2.5 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign in with Google</span>
            </button>
          </div>
        ) : !isOwner ? (
          <div className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-6 text-center space-y-3">
            <p className="text-sm font-medium text-[#27272A] dark:text-[#CBD5E1]">
              Signed in as <strong className="text-[#111111] dark:text-[#F5F2EB]">{user.email}</strong>.
              Only the verified portfolio owner can access inquiries.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-[#111111] dark:text-[#F5F2EB] text-xs font-bold px-4 py-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 pb-3 border-b-2 border-[#111111] dark:border-white/20 text-xs font-semibold text-[#52525B] dark:text-[#94A3B8]">
              <span>
                Signed in as <strong className="text-[#111111] dark:text-[#F5F2EB]">{user.email}</strong>
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 text-[#111111] dark:text-[#F5F2EB] hover:text-[#2563EB] dark:hover:text-[#FEF08A] font-bold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>

            {error && (
              <p className="text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5]" role="alert">
                {error}
              </p>
            )}

            {loadingMessages ? (
              <div className="py-10 flex items-center justify-center gap-2 text-sm font-semibold text-[#52525B] dark:text-[#94A3B8]">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Loading inquiries...</span>
              </div>
            ) : messages.length === 0 ? (
              <div className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-8 text-center text-sm font-medium text-[#52525B] dark:text-[#94A3B8]">
                No inquiries received yet.
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-black text-[#111111] dark:text-[#F5F2EB]">
                          {item.subject}
                        </h3>
                        <p className="text-xs font-medium text-[#3F3F46] dark:text-[#CBD5E1]">
                          {item.name} ·{' '}
                          <a
                            href={`mailto:${item.email}`}
                            className="text-[#2563EB] dark:text-[#60A5FA] font-bold hover:underline"
                          >
                            {item.email}
                          </a>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${item.subject}`}
                          value={item.status}
                          onChange={(e) =>
                            void handleStatusChange(
                              item.id,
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
                          onClick={() => void handleDelete(item.id)}
                          aria-label={`Delete inquiry from ${item.name}`}
                          className="p-1.5 bg-white dark:bg-[#1B2030] hover:bg-[#FEE2E2] dark:hover:bg-[#7F1D1D] border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-[#111111] dark:text-[#F5F2EB] hover:text-[#DC2626] dark:hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#27272A] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-wrap">
                      {item.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
