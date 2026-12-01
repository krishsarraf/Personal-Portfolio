import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  Award,
  BookOpen,
  Calendar,
  GraduationCap,
  MapPin,
  Maximize2,
  School,
  X,
} from 'lucide-react';
import { FadeUp, MaskedWords } from './ScrollReveal';

interface EducationItem {
  id: string;
  step: string;
  period: string;
  title: string;
  institution: string;
  program: string;
  location: string;
  focus: string;
  highlights: string[];
  accentBg: string;
  icon: typeof GraduationCap;
  certificateImage?: string;
  certificateAlt?: string;
  certificateCaption?: string;
}

const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'see',
    step: '01',
    period: '2024',
    title: 'SEE Completed',
    institution: 'International Symbiosis Secondary School Pvt. Ltd.',
    program: 'Secondary Education Examination (SEE)',
    location: 'Nepal · NEB',
    focus: 'Built strong analytical foundations in mathematics, science, and computing.',
    highlights: [
      'Completed Secondary Education Examination (SEE)',
      'Early interest in web technologies & visual design',
      'Active participation in school tech & learning projects',
    ],
    accentBg: 'bg-[#93C5FD]',
    icon: School,
    certificateImage: '/assets/aistudio/School_Certificate_87b0b58a.jpeg',
    certificateAlt:
      'Certification of Academic Completion presented to Mr. Krish Sarraf for completing Secondary Education Examination (SEE - Grade 10) in 2024 from International Symbiosis Secondary School Pvt. Ltd., Kalaiya-1, Bara',
    certificateCaption:
      'Certification of Academic Completion · SEE (Grade 10) · 2024',
  },
  {
    id: 'plus-two',
    step: '02',
    period: '2024–2026',
    title: 'Higher Secondary (+2)',
    institution: 'Birgunj Public College',
    program: 'Management with Computer Science · Grade 12',
    location: 'Birgunj, Nepal · NEB',
    focus: 'Combined core management principles with programming, web basics, and logic.',
    highlights: [
      'Management with Computer Science (Grade 12)',
      'Studied C programming, HTML & web fundamentals',
      'Balanced academics alongside hands-on UI/UX practice',
    ],
    accentBg: 'bg-[#FEF08A]',
    icon: BookOpen,
    certificateImage: '/assets/aistudio/IMG_20261124_194032801_1eaa7e95.jpg',
    certificateAlt:
      'Certificate of Appreciation presented to Krish Sarraf for achieving GPA 3.28 in the Grade 12 NEB Examination 2083 from Birgunj Public College',
    certificateCaption:
      'Certificate of Appreciation · Grade 12 NEB Examination 2083 (GPA 3.28)',
  },
  {
    id: 'bitm',
    step: '03',
    period: '2026–Present',
    title: "Bachelor's Degree",
    institution: 'Birgunj Public College, Tribhuvan University',
    program: 'BITM – First Year',
    location: 'Birgunj, Nepal · Tribhuvan University',
    focus:
      'Pursuing Bachelor of Information Technology and Management while crafting modern web products.',
    highlights: [
      'Bachelor of Information Technology and Management (BITM)',
      'Affiliated with Tribhuvan University (First Year)',
      'Bridging software engineering, UI systems & IT management',
    ],
    accentBg: 'bg-[#4ADE80]',
    icon: GraduationCap,
  },
];

export function EducationSection() {
  const [activeId, setActiveId] = useState<string>(EDUCATION_ITEMS[2].id);
  const [openCertId, setOpenCertId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<EducationItem | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const activeItem =
    EDUCATION_ITEMS.find((item) => item.id === activeId) ?? EDUCATION_ITEMS[2];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="education"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Animated Active Milestone Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <FadeUp delay={0} distance={12}>
                <p className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-2">
                  04. Education Timeline
                </p>
              </FadeUp>
              <h2 className="font-heading text-3xl sm:text-4xl font-black tracking-tight text-[#111111] dark:text-[#F5F2EB] leading-[1.14] mb-4">
                <MaskedWords text="Academic Journey & Milestones" />
              </h2>
              <FadeUp delay={0.14} distance={14}>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#CBD5E1] leading-relaxed font-medium">
                  From foundational school studies to pursuing a Bachelor&apos;s
                  in Information Technology and Management at Tribhuvan University.
                </p>
              </FadeUp>
            </div>

            {/* Interactive Animated Spotlight Card */}
            <FadeUp delay={0.2} distance={16}>
              <div className="relative bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-5 sm:p-6 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-[#2563EB]"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4 pt-1"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 border-2 border-[#111111] flex items-center justify-center shrink-0 ${activeItem.accentBg}`}
                        >
                          <ActiveIcon
                            className="w-5 h-5 text-[#111111]"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="block font-mono-code text-[11px] font-bold text-[#2563EB] dark:text-[#60A5FA]">
                            {activeItem.period}
                          </span>
                          <h3 className="font-heading text-base font-black text-[#111111] dark:text-[#F5F2EB] leading-tight">
                            {activeItem.title}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono-code text-xs font-black text-[#111111] bg-[#FEF08A] border-2 border-[#111111] px-2 py-0.5 tabular-nums">
                        {activeItem.step}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#27272A] dark:text-[#CBD5E1] leading-relaxed font-medium">
                      {activeItem.focus}
                    </p>

                    <ul className="space-y-2 pt-3 border-t-2 border-[#111111] dark:border-white/20">
                      {activeItem.highlights.map((point, idx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: 0.04 + idx * 0.04,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-start gap-2.5 text-xs text-[#27272A] dark:text-[#CBD5E1] font-medium"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-2 h-2 bg-[#111111] dark:bg-[#FEF08A] shrink-0"
                          />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#52525B] dark:text-[#94A3B8] font-semibold">
                      <div className="flex items-center gap-2">
                        <MapPin
                          className="w-3.5 h-3.5 text-[#111111] dark:text-[#FEF08A] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{activeItem.location}</span>
                      </div>
                      {activeItem.certificateImage && (
                        <button
                          type="button"
                          onClick={() => setOpenCertId(activeItem.id)}
                          className="inline-flex items-center gap-1.5 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] px-2.5 py-1 text-[11px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] transition-colors cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {openCertId === activeItem.id
                              ? 'Certificate Shown'
                              : 'View Certificate'}
                          </span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </FadeUp>
          </div>

          {/* Right Vertical Scroll-Driven Timeline */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-11">
            {/* Base vertical rail */}
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-6 bottom-6 w-[3px] bg-[#111111]/20 dark:bg-white/20"
            />
            {/* Scroll-animated progress rail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothProgress }}
              className="absolute left-3 sm:left-4 top-6 bottom-6 w-[3px] origin-top bg-[#111111] dark:bg-[#FEF08A]"
            />

            <div className="space-y-5">
              {EDUCATION_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Square Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] sm:-left-[34px] top-7 w-3.5 h-3.5 border-2 border-[#111111] dark:border-[#E2E8F0] transition-transform duration-150 ${
                        isActive
                          ? 'scale-125 bg-[#FEF08A]'
                          : 'scale-100 bg-white dark:bg-[#1B2030]'
                      }`}
                    />

                    <motion.button
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        if (item.certificateImage) {
                          setOpenCertId((prev) =>
                            prev === item.id ? null : item.id
                          );
                        } else {
                          setOpenCertId(null);
                        }
                      }}
                      onMouseEnter={() => setActiveId(item.id)}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`group relative w-full text-left border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-5 sm:p-6 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 ${
                        isActive
                          ? 'bg-[#FEF08A] shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#3B82F6]'
                          : 'bg-white dark:bg-[#1B2030] hover:bg-[#FFFDF7] dark:hover:bg-[#242B3D] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F]'
                      }`}
                    >
                      <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: -6 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                            className={`w-11 h-11 border-2 border-[#111111] flex items-center justify-center shrink-0 ${
                              isActive ? 'bg-[#2563EB] text-white' : `${item.accentBg} text-[#111111]`
                            }`}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </motion.div>

                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-3">
                              <span
                                className={`inline-flex items-center gap-1.5 font-mono-code text-xs font-bold ${
                                  isActive
                                    ? 'text-[#111111]'
                                    : 'text-[#111111] dark:text-[#E2E8F0]'
                                }`}
                              >
                                <Calendar
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                <span>{item.period}</span>
                              </span>
                              {item.certificateImage && (
                                <span
                                  className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                                    isActive
                                      ? 'text-[#2563EB]'
                                      : 'text-[#2563EB] dark:text-[#60A5FA]'
                                  }`}
                                >
                                  <Award
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {openCertId === item.id
                                      ? 'Hide Certificate'
                                      : 'Click for Certificate'}
                                  </span>
                                </span>
                              )}
                            </div>

                            <h3
                              className={`font-heading text-lg sm:text-xl font-black leading-snug ${
                                isActive
                                  ? 'text-[#111111]'
                                  : 'text-[#111111] dark:text-[#F5F2EB]'
                              }`}
                            >
                              {item.title}
                            </h3>

                            <p
                              className={`text-sm font-bold leading-snug ${
                                isActive
                                  ? 'text-[#111111]'
                                  : 'text-[#111111] dark:text-[#E2E8F0]'
                              }`}
                            >
                              {item.institution}
                            </p>

                            <p
                              className={`text-xs sm:text-sm font-medium leading-relaxed ${
                                isActive
                                  ? 'text-[#3F3F46]'
                                  : 'text-[#3F3F46] dark:text-[#CBD5E1]'
                              }`}
                            >
                              {item.program}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`font-mono-code text-xs font-black tabular-nums shrink-0 ${
                            isActive
                              ? 'text-[#111111]'
                              : 'text-[#111111] dark:text-[#E2E8F0]'
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>
                    </motion.button>

                    <AnimatePresence initial={false}>
                      {item.certificateImage && openCertId === item.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.97 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="mt-3 bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-3.5 sm:p-4 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F]"
                        >
                          <div className="flex items-center justify-between gap-3 mb-2.5 pb-2 border-b-2 border-[#111111] dark:border-white/20">
                            <div className="flex items-center gap-2 min-w-0">
                              <Award
                                className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0"
                                aria-hidden="true"
                              />
                              <p className="text-xs font-bold text-[#111111] dark:text-[#F5F2EB] truncate">
                                {item.certificateCaption}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setLightboxItem(item)}
                              aria-label="Open full-size certificate"
                              className="inline-flex items-center gap-1 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] px-2.5 py-1 text-[11px] font-bold text-[#111111] transition-colors shrink-0 cursor-pointer"
                            >
                              <Maximize2
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span>Zoom</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setLightboxItem(item)}
                            className="group/cert relative block w-full overflow-hidden border-2 border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                          >
                            <img
                              src={item.certificateImage}
                              alt={item.certificateAlt ?? item.title}
                              loading="lazy"
                              className="w-full h-auto max-h-72 object-contain mx-auto transition-transform duration-200 group-hover/cert:scale-[1.015]"
                            />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Size Certificate Lightbox */}
      <AnimatePresence>
        {lightboxItem?.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.certificateCaption ?? lightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 dark:bg-[#07090F]/85 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white dark:bg-[#1B2030] border-[3px] border-[#111111] dark:border-[#E2E8F0]/80 p-4 sm:p-5 shadow-[10px_10px_0px_#FEF08A] dark:shadow-[10px_10px_0px_#3B82F6]"
            >
              <div className="flex items-center justify-between gap-4 mb-3 pb-2.5 border-b-2 border-[#111111] dark:border-white/20">
                <p className="text-xs sm:text-sm font-black text-[#111111] dark:text-[#F5F2EB]">
                  {lightboxItem.certificateCaption}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close certificate preview"
                  className="w-8 h-8 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="overflow-hidden border-2 border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520]">
                <img
                  src={lightboxItem.certificateImage}
                  alt={lightboxItem.certificateAlt ?? lightboxItem.title}
                  className="w-full h-auto max-h-[78vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
