import React, { useState } from 'react';
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ThemeMode } from '../App';

const NAVBAR_SOCIALS = [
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

interface PortfolioNavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenContact: () => void;
  onOpenAdmin?: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function PortfolioNavbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenContact,
  onOpenAdmin,
}: PortfolioNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-[#F4F0E6] dark:bg-[#121520] border-b-[3px] border-[#111111] dark:border-[#E2E8F0]/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 xl:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2.5 xl:gap-5">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-2.5 text-[#111111] dark:text-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-4"
        >
          <motion.span
            whileHover={{ rotate: -6, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            className="inline-flex items-center justify-center w-8 h-8 bg-[#FEF08A] border-2 border-[#111111] dark:border-[#FEF08A] text-[#111111] font-mono-code text-xs font-bold shadow-[2px_2px_0px_#2563EB]"
          >
            &lt;/&gt;
          </motion.span>
          <span className="font-heading text-lg font-black tracking-tight">
            KS
          </span>
        </a>

        {/* Zone 2: Single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-5 text-[13px] xl:text-sm font-bold"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#2563EB] dark:text-[#FEF08A]'
                    : 'text-[#52525B] dark:text-[#CBD5E1] hover:text-[#111111] dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#2563EB] dark:bg-[#FEF08A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Email + Socials + Theme Toggle + Primary action + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="mailto:krishsarraf70@gmail.com"
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] dark:text-[#E2E8F0] hover:text-[#2563EB] dark:hover:text-[#FEF08A] transition-colors whitespace-nowrap shrink-0 border-r-2 border-[#111111]/25 dark:border-white/20 pr-2.5 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <Mail
              className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA] shrink-0"
              aria-hidden="true"
            />
            <span>krishsarraf70@gmail.com</span>
          </a>

          <div className="hidden sm:flex items-center gap-1.5 border-r-2 border-[#111111]/25 dark:border-white/20 pr-2.5">
            {NAVBAR_SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="w-7 h-7 xl:w-8 xl:h-8 bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] hover:-translate-x-0.5 hover:-translate-y-0.5 text-[#111111] dark:text-[#F5F2EB] dark:hover:text-[#111111] flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>

          {/* Compact Dark / Light Mode Switch */}
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.92 }}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center justify-center w-7 h-7 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] text-[#111111] dark:text-[#FEF08A] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center justify-center"
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center justify-center"
                >
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#FEF08A] hover:bg-[#FEF9C3] text-[#111111] border-2 border-[#111111] dark:border-[#FEF08A] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#3B82F6] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-xs xl:text-sm font-bold px-3.5 xl:px-4 py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] text-[#111111] dark:text-[#F5F2EB] hover:bg-[#FEF08A] dark:hover:text-[#111111] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F0E6] dark:bg-[#121520] border-b-[3px] border-[#111111] dark:border-[#E2E8F0]/80 px-5 py-5 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`block py-2 text-base font-bold transition-colors border-b border-[#111111]/15 dark:border-white/15 ${
                activeSection === link.id
                  ? 'text-[#2563EB] dark:text-[#FEF08A]'
                  : 'text-[#111111] dark:text-[#F5F2EB] hover:text-[#2563EB] dark:hover:text-[#FEF08A]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 space-y-2.5">
            <a
              href="mailto:krishsarraf70@gmail.com"
              className="flex items-center gap-2 py-1 text-xs font-semibold text-[#111111] dark:text-[#E2E8F0] hover:text-[#2563EB] dark:hover:text-[#FEF08A]"
            >
              <Mail
                className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]"
                aria-hidden="true"
              />
              <span>krishsarraf70@gmail.com</span>
            </a>
            <div className="flex flex-wrap items-center gap-2">
              {NAVBAR_SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] hover:bg-[#FEF08A] text-[#111111] dark:text-[#F5F2EB] dark:hover:text-[#111111] text-xs font-bold transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#FEF08A] hover:bg-[#FEF9C3] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#3B82F6] text-sm font-bold px-4 py-2.5 transition-colors cursor-pointer"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#07090F] text-[#111111] dark:text-[#F5F2EB] dark:hover:text-[#111111] text-sm font-bold px-4 py-2.5 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Admin Login</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
