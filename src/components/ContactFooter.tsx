import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Quote,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_LIMITS, submitContactMessage } from '../lib/firebase';
import { FadeUp, MaskedWords } from './ScrollReveal';

const FEATURED_COMMENTS = [
  {
    id: 'featured-gautam',
    quote:
      'Krish is an exceptional designer and developer who delivers high-quality work on time. His attention to UI/UX detail and problem-solving skills are outstanding.',
    name: 'Gautam Sarraf',
    role: 'CEO, Baudhika',
    initials: 'GS',
    avatarBg: 'bg-[#FEF08A] text-[#111111]',
  },
  {
    id: 'featured-aarav',
    quote:
      'Working with Krish was seamless from day one. He translates complex product requirements into clean, responsive interfaces with impressive speed and precision.',
    name: 'Aarav Mehta',
    role: 'CEO, CloudPulse Technologies',
    initials: 'AM',
    avatarBg: 'bg-[#2563EB] text-white',
  },
  {
    id: 'featured-rohan',
    quote:
      'Krish brings a rare balance of sharp visual design and reliable engineering execution. His dedication to user experience elevated our entire web platform.',
    name: 'Rohan Sharma',
    role: 'CEO, NexaStack Labs',
    initials: 'RS',
    avatarBg: 'bg-[#4ADE80] text-[#111111]',
  },
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    icon: Github,
    href: 'https://github.com/krishsarraf',
  },
  {
    label: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/krish-sarraf-8874783a9/',
  },
  {
    label: 'Instagram',
    icon: Instagram,
    href: 'https://www.instagram.com/krishsarraf__/?hl=en',
  },
  {
    label: 'Facebook',
    icon: Facebook,
    href: 'https://www.facebook.com/krishsarraf01',
  },
];

interface ContactFooterProps {
  onOpenContact?: () => void;
  onOpenInbox?: () => void;
  onDownloadCV?: () => void;
  onOpenAdmin?: () => void;
}

export function ContactFooter({
  onOpenContact: _onOpenContact,
  onOpenInbox: _onOpenInbox,
  onDownloadCV: _onDownloadCV,
  onOpenAdmin,
}: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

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
    if (!subject.trim()) {
      setError('Please enter a subject.');
      return;
    }
    if (!message.trim()) {
      setError('Please tell me about your project.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await submitContactMessage({
        name,
        email,
        subject,
        message,
        source: 'footer_form',
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError('Unable to send your message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-white dark:bg-[#1B2030]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Let's Work Together + Contact Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-heading text-4xl sm:text-[44px] font-black tracking-tight leading-[1.08] mb-4">
                  <span className="inline-flex flex-wrap gap-x-[0.24em]">
                    <MaskedWords text="Let's" className="text-[#111111] dark:text-[#F5F2EB]" />
                    <MaskedWords
                      text="Work Together"
                      delay={0.08}
                      className="text-[#2563EB] dark:text-[#60A5FA]"
                    />
                  </span>
                </h2>
                <FadeUp delay={0.18} distance={14}>
                  <p className="text-[#3F3F46] dark:text-[#CBD5E1] text-sm sm:text-base leading-relaxed max-w-md font-medium">
                    Have a project in mind or just want to say hi? My inbox is
                    always open. I&apos;ll get back to you within 24 hours.
                  </p>
                </FadeUp>
              </div>

              <FadeUp delay={0.24} distance={18}>
                <div className="space-y-3.5">
                  {/* Email Card */}
                  <div className="flex items-center justify-between gap-4 bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] px-4 py-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 bg-[#FEF08A] border-2 border-[#111111] flex items-center justify-center shrink-0">
                        <Mail
                          className="w-4 h-4 text-[#111111]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono-code text-[10px] font-bold tracking-[0.14em] uppercase text-[#52525B] dark:text-[#94A3B8]">
                          Email
                        </span>
                        <a
                          href="mailto:krishsarraf70@gmail.com"
                          className="block text-sm font-bold text-[#111111] dark:text-[#F5F2EB] truncate hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors"
                        >
                          krishsarraf70@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail('krishsarraf70@gmail.com')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] dark:text-[#F5F2EB] bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] px-2.5 py-1"
                    >
                      {copiedEmail ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]"
                            aria-hidden="true"
                          />
                          <span className="text-[#16A34A] dark:text-[#4ADE80]">Copied</span>
                        </>
                      ) : (
                        <>
                          <span>Copy</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Location Card */}
                  <div className="flex items-center justify-between gap-4 bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] px-4 py-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 bg-[#2563EB] border-2 border-[#111111] flex items-center justify-center shrink-0">
                        <MapPin
                          className="w-4 h-4 text-white"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono-code text-[10px] font-bold tracking-[0.14em] uppercase text-[#52525B] dark:text-[#94A3B8]">
                          Location
                        </span>
                        <span className="block text-sm font-bold text-[#111111] dark:text-[#F5F2EB]">
                          Birgunj, Nepal
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Direct Social Profile Links */}
                  <div className="pt-2">
                    <span className="block font-mono-code text-[10px] font-bold tracking-[0.14em] uppercase text-[#52525B] dark:text-[#94A3B8] mb-2.5">
                      Social Profiles
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                      {SOCIAL_LINKS.map((social) => {
                        const Icon = social.icon;
                        return (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-white dark:bg-[#121520] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#07090F] px-3 py-2.5 text-xs font-bold text-[#111111] dark:text-[#F5F2EB] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                          >
                            <Icon
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{social.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Right Column: Send me a message form */}
            <FadeUp delay={0.16} distance={22} className="lg:col-span-7">
              <div className="relative bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 shadow-[8px_8px_0px_#111111] dark:shadow-[8px_8px_0px_#07090F] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-2 bg-[#2563EB]"
                />

                <div className="flex items-center justify-between gap-4 mb-6 pt-1">
                  <h3 className="font-heading text-xl sm:text-2xl font-black text-[#111111] dark:text-[#F5F2EB]">
                    Send me a message
                  </h3>
                </div>

                {submitted ? (
                  <div className="bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] p-7 text-center space-y-3">
                    <CheckCircle2
                      className="w-10 h-10 text-[#16A34A] dark:text-[#4ADE80] mx-auto"
                      aria-hidden="true"
                    />
                    <h4 className="font-heading text-lg font-black text-[#111111] dark:text-[#F5F2EB]">
                      Message Sent Successfully
                    </h4>
                    <p className="text-sm text-[#3F3F46] dark:text-[#CBD5E1] font-medium max-w-sm mx-auto">
                      Thanks for reaching out. I&apos;ll reply to your inbox
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 inline-flex items-center justify-center px-5 py-2 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#07090F] text-xs font-bold text-[#111111] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono-code text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111] dark:text-[#E2E8F0] mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          maxLength={CONTACT_LIMITS.nameMax}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-4 py-3 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono-code text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111] dark:text-[#E2E8F0] mb-2"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          maxLength={CONTACT_LIMITS.emailMax}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-4 py-3 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono-code text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111] dark:text-[#E2E8F0] mb-2"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        maxLength={CONTACT_LIMITS.subjectMax}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Project Inquiry"
                        className="w-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-4 py-3 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-code text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111] dark:text-[#E2E8F0] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        maxLength={CONTACT_LIMITS.messageMax}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project..."
                        className="w-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 focus:border-[#2563EB] dark:focus:border-[#FEF08A] px-4 py-3 text-sm font-medium text-[#111111] dark:text-[#F5F2EB] placeholder:text-[#71717A] dark:placeholder:text-[#94A3B8] outline-none transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5]" role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-65 text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-sm font-bold py-3.5 px-6 transition-all cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FEF08A] focus-visible:outline-offset-2"
                    >
                      {submitting ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Complete Professional Brutalist Footer */}
      <footer className="relative pt-16 pb-10 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520] overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Executive Pre-Footer Collaboration Callout */}
          <FadeUp delay={0} distance={16}>
            <div className="mb-10 bg-[#FEF08A] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#3B82F6] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="font-mono-code text-[11px] font-bold tracking-[0.16em] uppercase text-[#111111] mb-2">
                  Open for Opportunities &amp; Collaborations
                </p>
                <h2 className="font-heading text-2xl sm:text-[28px] font-black tracking-tight text-[#111111] leading-snug mb-2">
                  Ready to build something thoughtful together?
                </h2>
                <p className="text-sm text-[#27272A] font-medium leading-relaxed">
                  Whether you&apos;re hiring for an IT / frontend role or
                  planning a web product, feel free to reach out directly.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {_onOpenContact && (
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={_onOpenContact}
                    className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] text-sm font-bold px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111] focus-visible:outline-offset-2"
                  >
                    <span>Start a Project Brief</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </motion.button>
                )}
              </div>
            </div>
          </FadeUp>

          {/* Testimonial Section */}
          <FadeUp delay={0.06} distance={14}>
            <div className="mb-14 pb-10 border-b-2 border-[#111111] dark:border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {FEATURED_COMMENTS.map((testimonial, idx) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -3 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] p-5 flex flex-col justify-between gap-5"
                  >
                    <blockquote className="flex items-start gap-3">
                      <Quote
                        className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[#27272A] dark:text-[#CBD5E1] font-medium leading-relaxed">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </blockquote>
                    <div className="flex items-center gap-3 pt-3 border-t-2 border-[#111111] dark:border-white/20">
                      <div
                        aria-hidden="true"
                        className={`w-9 h-9 border-2 border-[#111111] ${testimonial.avatarBg} flex items-center justify-center text-xs font-black shrink-0`}
                      >
                        {testimonial.initials}
                      </div>
                      <div className="min-w-0">
                        <cite className="not-italic block text-sm font-black text-[#111111] dark:text-[#F5F2EB] truncate">
                          {testimonial.name}
                        </cite>
                        <span className="block text-xs font-semibold text-[#52525B] dark:text-[#94A3B8] truncate">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* 4-Column Professional Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b-2 border-[#111111] dark:border-white/20">
            {/* Brand & Bio Column */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#home"
                className="group inline-flex items-center gap-2.5 text-[#111111] dark:text-[#F5F2EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <motion.span
                  whileHover={{ rotate: -6, scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="inline-flex items-center justify-center w-9 h-9 bg-[#FEF08A] border-2 border-[#111111] text-[#111111] font-mono-code text-xs font-bold shadow-[2px_2px_0px_#2563EB]"
                >
                  &lt;/&gt;
                </motion.span>
                <div>
                  <span className="block font-heading text-lg font-black tracking-tight leading-none">
                    Krish Sarraf
                  </span>
                  <span className="block text-[11px] font-semibold text-[#52525B] dark:text-[#94A3B8] mt-1">
                    BITM Student · Aspiring IT Professional
                  </span>
                </div>
              </a>

              <p className="text-sm text-[#3F3F46] dark:text-[#CBD5E1] font-medium leading-relaxed max-w-xs">
                Designing and engineering intuitive web products, structured
                design systems, and responsive user experiences from Birgunj,
                Nepal.
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      whileHover={{ y: -2 }}
                      className="w-9 h-9 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] text-[#111111] dark:text-[#F5F2EB] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </div>

              {onOpenAdmin && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-1.5 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] px-3 py-1.5 text-[11px] font-bold text-[#111111] dark:text-[#F5F2EB] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                  >
                    <Lock
                      className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>Admin Login</span>
                  </button>
                </div>
              )}
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <h3 className="font-mono-code text-xs font-black tracking-[0.14em] uppercase text-[#111111] dark:text-[#F5F2EB] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm font-semibold">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About', href: '#about' },
                  { label: 'Skills', href: '#skills' },
                  { label: 'Experience', href: '#experience' },
                  { label: 'Education', href: '#education' },
                  { label: 'Achievements', href: '#achievements' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Contact', href: '#contact' },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[#3F3F46] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors group"
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Capabilities & Academic Column */}
            <div className="lg:col-span-3">
              <h3 className="font-mono-code text-xs font-black tracking-[0.14em] uppercase text-[#111111] dark:text-[#F5F2EB] mb-4">
                Expertise &amp; Focus
              </h3>
              <ul className="space-y-2.5 text-sm font-semibold text-[#3F3F46] dark:text-[#CBD5E1] mb-5">
                <li>
                  <a
                    href="#skills"
                    className="hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors"
                  >
                    Frontend &amp; React Engineering
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors"
                  >
                    UI/UX Design &amp; Design Systems
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors"
                  >
                    C, JavaScript &amp; TypeScript
                  </a>
                </li>
                <li>
                  <a
                    href="#achievements"
                    className="hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors"
                  >
                    Hackathons &amp; Open Source
                  </a>
                </li>
              </ul>

              <div className="pt-4 border-t-2 border-[#111111]/20 dark:border-white/20 text-xs text-[#52525B] dark:text-[#94A3B8] space-y-1 font-semibold">
                <p className="font-bold text-[#111111] dark:text-[#F5F2EB]">
                  Birgunj Public College
                </p>
                <p>Tribhuvan University · BITM</p>
              </div>
            </div>

            {/* Direct Contact & Actions Column */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="font-mono-code text-xs font-black tracking-[0.14em] uppercase text-[#111111] dark:text-[#F5F2EB] mb-4">
                Direct Contact
              </h3>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="mailto:krishsarraf70@gmail.com"
                    className="flex items-center gap-2.5 text-sm font-bold text-[#111111] dark:text-[#F5F2EB] hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors min-w-0"
                  >
                    <Mail
                      className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">krishsarraf70@gmail.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail('krishsarraf70@gmail.com')}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#111111] dark:text-[#F5F2EB] bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 px-2 py-1 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="w-3 h-3 text-[#16A34A] dark:text-[#4ADE80]"
                          aria-hidden="true"
                        />
                        <span className="text-[#16A34A] dark:text-[#4ADE80]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2.5 text-sm font-medium text-[#3F3F46] dark:text-[#CBD5E1]">
                  <MapPin
                    className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Birgunj, Nepal</span>
                </div>

                <div className="flex items-center gap-2.5 text-sm font-medium text-[#3F3F46] dark:text-[#CBD5E1]">
                  <Clock
                    className="w-4 h-4 text-[#111111] dark:text-[#FEF08A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Response time: Within 24h · NPT</span>
                </div>
              </div>

              {_onOpenContact && (
                <button
                  type="button"
                  onClick={_onOpenContact}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] hover:text-[#111111] dark:hover:text-[#FEF08A] transition-colors cursor-pointer"
                >
                  <span>Open Quick Contact Modal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Bottom Legal & Utility Bar */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#52525B] dark:text-[#94A3B8]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
              <p>&copy; 2026 Krish Sarraf. All rights reserved.</p>
              <span aria-hidden="true" className="hidden sm:inline text-[#111111] dark:text-[#E2E8F0]">
                &middot;
              </span>
              <span>Crafted with React, TypeScript &amp; Tailwind CSS</span>
            </div>

            <div className="flex items-center gap-5">
              <span>Birgunj, Nepal</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 text-[#111111] dark:text-[#F5F2EB] hover:text-[#2563EB] dark:hover:text-[#FEF08A] font-bold transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-20 w-10 h-10 bg-[#FEF08A] hover:bg-[#FEF9C3] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#3B82F6] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
