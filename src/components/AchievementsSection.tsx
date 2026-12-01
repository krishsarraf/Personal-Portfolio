import React, { useState } from 'react';
import { Award, ChevronRight, Trophy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FadeUp, MaskedWords } from './ScrollReveal';
import { getTechBoxColor, TechBrandLogo, type TechLogoId } from './TechBrandLogo';

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MilestoneItem {
  id: string;
  logoId: TechLogoId;
  title: string;
  category: string;
  organizer?: string;
  description?: string;
  focusTag?: string;
}

interface CertificationItem {
  id: string;
  logoId: TechLogoId;
  title: string;
  domain: string;
  detail: string;
}

const KEY_MILESTONES: MilestoneItem[] = [
  {
    id: 'hacked-3',
    logoId: 'hackathon',
    title: 'Hackathon',
    category: 'HACKATHON',
  },
  {
    id: 'gssoc',
    logoId: 'opensource',
    title: 'Open Source Contribution',
    category: 'OPEN SOURCE',
    organizer: 'Organized by: GirlScript Summer of Code (GSSoC)',
    description:
      'Selected as a Contributor in GSSoC, contributing to open-source projects and collaborating with developers across India.',
    focusTag: 'National Open Source Program · Collaborative Git Workflows',
  },
];

const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'sql',
    logoId: 'sql',
    title: 'Database Programming with SQL',
    domain: 'Relational Data & Queries',
    detail: 'Schema design, joins, aggregations, and structured database querying.',
  },
  {
    id: 'java',
    logoId: 'java',
    title: 'Java Programming',
    domain: 'Object-Oriented Engineering',
    detail: 'Core Java syntax, classes, inheritance, collections, and problem solving.',
  },
  {
    id: 'javascript',
    logoId: 'javascript',
    title: 'JavaScript',
    domain: 'Dynamic Web Logic',
    detail: 'ES6+ syntax, DOM manipulation, asynchronous flows, and interactive UI logic.',
  },
  {
    id: 'css',
    logoId: 'css',
    title: 'CSS',
    domain: 'Visual Styling & Layout',
    detail: 'Flexbox, CSS Grid, responsive breakpoints, transitions, and modern UI styling.',
  },
  {
    id: 'html',
    logoId: 'html',
    title: 'HTML',
    domain: 'Semantic Web Structure',
    detail: 'Accessible document semantics, forms, media elements, and SEO-friendly markup.',
  },
  {
    id: 'react',
    logoId: 'react',
    title: 'React',
    domain: 'Component Architecture',
    detail: 'Reusable UI components, hooks, state management, and modern SPA patterns.',
  },
];

function AnimatedCheckCircle({
  index,
  isSelected,
}: {
  index: number;
  isSelected: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0"
      fill="none"
      aria-hidden="true"
      animate={{ scale: isSelected ? 1.12 : 1 }}
      transition={{ duration: 0.2, ease: EASE_EXPO }}
    >
      <motion.rect
        x="3"
        y="3"
        width="18"
        height="18"
        stroke="#111111"
        strokeWidth="2"
        fill={isSelected ? '#FEF08A' : '#FFFFFF'}
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: 0.45,
          delay: 0.06 + index * 0.05,
          ease: EASE_EXPO,
        }}
      />
      <motion.path
        d="M7.5 12.2L10.5 15.2L16.5 9.2"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: 0.35,
          delay: 0.18 + index * 0.05,
          ease: EASE_EXPO,
        }}
      />
    </motion.svg>
  );
}

function MilestoneCard({
  item,
  index,
  isActive,
  onSelect,
}: {
  item: MilestoneItem;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: EASE_EXPO,
      }}
    >
      <motion.button
        type="button"
        onClick={onSelect}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.995 }}
        transition={{ duration: 0.18, ease: EASE_EXPO }}
        className={`group relative w-full text-left p-6 sm:p-7 border-2 border-[#111111] dark:border-[#E2E8F0]/80 transition-all duration-150 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 ${
          isActive
            ? 'bg-[#FEF08A] shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#3B82F6]'
            : 'bg-[#F4F0E6] dark:bg-[#121520] hover:bg-white dark:hover:bg-[#242B3D] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F]'
        }`}
      >
        <div
          className={`relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 ${
            item.organizer || item.description ? 'mb-2.5' : 'mb-0'
          }`}
        >
          <div className="flex items-center gap-3">
            <motion.span
              whileHover={{ scale: 1.12, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className={`inline-flex items-center justify-center w-9 h-9 ${getTechBoxColor(item.logoId)} border-2 border-[#111111] shrink-0`}
            >
              <TechBrandLogo id={item.logoId} />
            </motion.span>
            <h4
              className={`font-heading text-lg sm:text-xl font-black ${
                isActive ? 'text-[#111111]' : 'text-[#111111] dark:text-[#F5F2EB]'
              }`}
            >
              {item.title}
            </h4>
          </div>
          <span
            className={`font-mono-code text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 sm:pt-1 ${
              isActive ? 'text-[#2563EB]' : 'text-[#2563EB] dark:text-[#60A5FA]'
            }`}
          >
            {item.category}
          </span>
        </div>

        {item.organizer && (
          <p
            className={`relative z-10 text-xs sm:text-sm font-bold pl-12 ${
              isActive ? 'text-[#27272A]' : 'text-[#27272A] dark:text-[#E2E8F0]'
            } ${item.description ? 'mb-3' : 'mb-0'}`}
          >
            {item.organizer}
          </p>
        )}

        {item.description && (
          <p
            className={`relative z-10 text-sm font-medium leading-relaxed max-w-4xl ${
              isActive ? 'text-[#27272A]' : 'text-[#27272A] dark:text-[#CBD5E1]'
            }`}
          >
            {item.description}
          </p>
        )}

        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2, ease: EASE_EXPO }}
              className={`relative z-10 mt-4 pt-3.5 border-t-2 border-[#111111] flex items-center gap-3 text-xs font-bold text-[#111111] ${
                item.focusTag ? 'justify-between' : 'justify-end'
              }`}
            >
              {item.focusTag && <span>{item.focusTag}</span>}
              <span className="font-mono-code text-[11px] uppercase whitespace-nowrap">
                Verified Milestone
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}

export function AchievementsSection() {
  const [activeMilestone, setActiveMilestone] = useState<string>(
    KEY_MILESTONES[0].id
  );
  const [selectedCert, setSelectedCert] = useState<string | null>(
    CERTIFICATIONS[0].id
  );

  return (
    <section
      id="achievements"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-white dark:bg-[#1B2030]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl">
          <FadeUp delay={0} distance={10}>
            <div className="inline-flex items-center gap-3 mb-3">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, ease: EASE_EXPO }}
                className="h-[3px] w-7 origin-left bg-[#111111] dark:bg-[#FEF08A]"
              />
              <span className="font-mono-code text-xs font-bold tracking-[0.18em] uppercase text-[#2563EB] dark:text-[#60A5FA]">
                05. Achievements
              </span>
            </div>
          </FadeUp>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.12] mb-3.5 text-[#111111] dark:text-[#F5F2EB]">
            <span className="inline-flex flex-wrap gap-x-[0.25em]">
              <MaskedWords text="Honors &" className="text-[#111111] dark:text-[#F5F2EB]" />
              <MaskedWords
                text="Certifications"
                delay={0.08}
                className="text-[#2563EB] dark:text-[#60A5FA]"
              />
            </span>
          </h2>

          <FadeUp delay={0.14} distance={14}>
            <p className="text-[#3F3F46] dark:text-[#CBD5E1] text-sm sm:text-base leading-relaxed font-medium">
              Highlights of hackathons, open source contributions, and verified
              professional courses.
            </p>
          </FadeUp>
        </div>

        {/* Subsection 1: Key Milestones */}
        <div className="mb-12">
          <FadeUp delay={0.06} distance={12}>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-[#FEF08A] border-2 border-[#111111] text-[#111111]">
                <Trophy className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg sm:text-xl font-black text-[#111111] dark:text-[#F5F2EB]">
                Key Milestones
              </h3>
            </div>
          </FadeUp>

          <div className="space-y-4">
            {KEY_MILESTONES.map((item, idx) => (
              <MilestoneCard
                key={item.id}
                item={item}
                index={idx}
                isActive={activeMilestone === item.id}
                onSelect={() => setActiveMilestone(item.id)}
              />
            ))}
          </div>
        </div>

        {/* Subsection 2: Professional Certifications */}
        <div>
          <FadeUp delay={0.08} distance={12}>
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 bg-[#2563EB] border-2 border-[#111111] text-white">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-black text-[#111111] dark:text-[#F5F2EB]">
                  Professional Certifications
                </h3>
              </div>
              <span className="font-mono-code text-[11px] font-bold text-[#52525B] dark:text-[#94A3B8] tabular-nums">
                {CERTIFICATIONS.length} Verified Courses
              </span>
            </div>
          </FadeUp>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EASE_EXPO }}
            className="bg-[#F4F0E6] dark:bg-[#121520] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F] divide-y-2 divide-[#111111] dark:divide-[#E2E8F0]/40 overflow-hidden"
          >
            {CERTIFICATIONS.map((cert, idx) => {
              const isSelected = selectedCert === cert.id;
              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    setSelectedCert((prev) => (prev === cert.id ? null : cert.id))
                  }
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_EXPO,
                  }}
                  className={`group relative w-full text-left px-5 sm:px-7 py-4 sm:py-[18px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-inset ${
                    isSelected
                      ? 'bg-[#FEF08A]'
                      : 'bg-white dark:bg-[#121520] hover:bg-[#F4F0E6] dark:hover:bg-[#242B3D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <AnimatedCheckCircle index={idx} isSelected={isSelected} />
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 ${getTechBoxColor(cert.logoId)} border border-[#111111] shrink-0 transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-6`}
                      >
                        <TechBrandLogo id={cert.logoId} size="sm" />
                      </span>
                      <span
                        className={`text-sm sm:text-[15px] font-bold truncate ${
                          isSelected
                            ? 'text-[#111111]'
                            : 'text-[#111111] dark:text-[#F5F2EB]'
                        }`}
                      >
                        {cert.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`hidden sm:inline text-xs font-bold ${
                          isSelected
                            ? 'text-[#3F3F46]'
                            : 'text-[#3F3F46] dark:text-[#94A3B8]'
                        }`}
                      >
                        {cert.domain}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isSelected
                            ? 'rotate-90 text-[#111111]'
                            : 'text-[#111111] dark:text-[#E2E8F0] group-hover:translate-x-0.5'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: EASE_EXPO }}
                        className="mt-2 pl-[68px] text-xs sm:text-sm text-[#111111] font-medium leading-relaxed"
                      >
                        {cert.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
