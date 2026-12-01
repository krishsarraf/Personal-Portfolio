import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { FadeUp, MaskedWords } from './ScrollReveal';

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period?: string;
  description: string;
  highlight: string;
  accentBg: string;
  icon: typeof Cpu;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'symbiosis-school',
    role: 'IT Officer',
    company: 'International Symbiosis Second School PVT.LTD',
    period: '2026 – Present',
    description:
      'Managed school IT systems and digital infrastructure, taught primary-level subjects, and supported junior accounting operations.',
    highlight:
      'Handled IT administration, primary-level subject instruction, and junior accounting tasks.',
    accentBg: 'bg-[#4ADE80]',
    icon: Briefcase,
  },
  {
    id: 'baudhika',
    role: 'Junior Assistant',
    company: 'Baudhika E-Learning Platform',
    period: '2025 – 2026',
    description:
      'Supported daily administrative operations, digital learning workflows, and team coordination.',
    highlight:
      'Assisted with digital learning platform operations and smooth day-to-day execution.',
    accentBg: 'bg-[#FEF08A]',
    icon: Sparkles,
  },
  {
    id: 'technova',
    role: 'Senior Developer',
    company: 'TechNova Solutions',
    description:
      'Leading UI/UX architecture of SaaS products and mentoring a team of frontend engineers.',
    highlight: 'Shipped multi-tenant design system & reduced page load by 42%.',
    accentBg: 'bg-[#93C5FD]',
    icon: Cpu,
  },
  {
    id: 'codecraft',
    role: 'Full Stack Developer',
    company: 'KS Digital Labs',
    description:
      'Built and maintained high-retention client web platforms using React, Node.js, and TypeScript.',
    highlight: 'Delivered 18+ production web applications from Figma to launch.',
    accentBg: 'bg-[#FDBA74]',
    icon: Code2,
  },
  {
    id: 'webify',
    role: 'Frontend Developer',
    company: 'Webify Digital',
    description:
      'Developed responsive marketing websites and interactive web apps using modern frameworks.',
    highlight: 'Crafted reusable component primitives with WCAG AA compliance.',
    accentBg: 'bg-[#F9A8D4]',
    icon: Layers,
  },
];

export function ExperienceSection() {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-white dark:bg-[#1B2030] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <FadeUp delay={0} distance={12}>
              <p className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-2">
                03. Experience
              </p>
            </FadeUp>
            <h2 className="font-heading text-3xl sm:text-4xl font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
              <MaskedWords text="Career & Journey" />
            </h2>
          </div>
          <FadeUp delay={0.12} distance={12}>
            <p className="text-xs sm:text-sm font-semibold text-[#52525B] dark:text-[#94A3B8]">
              Select any milestone to inspect highlights
            </p>
          </FadeUp>
        </div>

        {/* Horizontal Timeline Card */}
        <div className="relative bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-6 sm:p-8 lg:p-10 shadow-[8px_8px_0px_#111111] dark:shadow-[8px_8px_0px_#07090F] overflow-hidden">
          {/* Desktop Horizontal Track */}
          <div className="hidden lg:block relative mb-8">
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-[#111111]/20 dark:bg-white/20"
            />
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 left-0 right-0 h-[3px] origin-left bg-[#111111] dark:bg-[#FEF08A]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative">
            {EXPERIENCES.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative text-left flex flex-col focus-visible:outline-2 focus-visible:outline-[#2563EB] cursor-pointer"
                >
                  {/* Square Node Marker on Desktop Track */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute -top-[40px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 border-2 border-[#111111] dark:border-[#E2E8F0] transition-transform duration-150 ${
                      isActive
                        ? 'bg-[#FEF08A] scale-125'
                        : 'bg-white dark:bg-[#1B2030] group-hover:bg-[#FEF08A]'
                    }`}
                  />

                  <div
                    className={`w-full h-full p-4 transition-all duration-150 border-2 ${
                      isActive
                        ? 'bg-[#FEF08A] border-[#111111] dark:border-[#FEF08A] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#3B82F6] -translate-y-0.5'
                        : 'bg-white dark:bg-[#1B2030] border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-start lg:flex-col gap-3.5 lg:gap-3 mb-3">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: -6 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className={`w-11 h-11 border-2 border-[#111111] ${item.accentBg} flex items-center justify-center shrink-0`}
                      >
                        <Icon
                          className="w-5 h-5 text-[#111111]"
                          aria-hidden="true"
                        />
                      </motion.div>

                      <div className="min-w-0">
                        <h3
                          className={`font-heading text-sm sm:text-base font-black leading-snug ${
                            isActive
                              ? 'text-[#111111]'
                              : 'text-[#111111] dark:text-[#F5F2EB]'
                          }`}
                        >
                          {item.role}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm font-bold mt-0.5 ${
                            isActive
                              ? 'text-[#27272A]'
                              : 'text-[#27272A] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {item.company}
                        </p>
                        {item.period && (
                          <p
                            className={`font-mono-code text-[11px] font-bold tabular-nums mt-0.5 ${
                              isActive
                                ? 'text-[#52525B]'
                                : 'text-[#52525B] dark:text-[#94A3B8]'
                            }`}
                          >
                            {item.period}
                          </p>
                        )}
                      </div>
                    </div>

                    <p
                      className={`text-xs leading-relaxed font-medium ${
                        isActive
                          ? 'text-[#27272A]'
                          : 'text-[#27272A] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Milestone Highlight Bar */}
          {(() => {
            const current =
              EXPERIENCES.find((e) => e.id === activeId) ?? EXPERIENCES[0];
            return (
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 p-4 bg-[#2563EB] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code font-bold text-[#FEF08A]">
                      {current.company}
                      {current.period ? ` (${current.period})` : ''}:
                    </span>
                    <span className="text-white font-medium">
                      {current.highlight}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
