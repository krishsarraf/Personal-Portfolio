import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FadeUp, MaskedWords } from './ScrollReveal';

export interface ProjectItem {
  number: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  outcome: string;
  challenge: string;
  solution: string;
  previewKind: 'ecommerce' | 'tasks' | 'crypto' | 'designsystem' | 'fintech' | 'studio';
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'E-Commerce Platform',
    summary: 'Full-stack e-commerce solution with modern UI/UX and instant checkout.',
    role: 'Lead UI/UX Designer & Frontend Engineer',
    year: '2026',
    stack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS'],
    outcome: '+38% Checkout Conversion Rate in 90 Days',
    challenge:
      'Shoppers dropped off during multi-step cart configuration and variant switching on mobile viewports.',
    solution:
      'Designed a single-surface variant drawer with real-time inventory indicators and reduced checkout from 5 screens to 2.',
    previewKind: 'ecommerce',
  },
  {
    number: '02',
    title: 'Task Management App',
    summary: 'Collaborative task management application built for high-velocity teams.',
    role: 'Product Designer & UI Engineer',
    year: '2026',
    stack: ['Figma', 'Next.js', 'TypeScript', 'Design Tokens'],
    outcome: '4.9/5 Team Usability Score Across 1,400 Users',
    challenge:
      'Engineering and design leads struggled to track sprint dependencies without cluttered multi-panel modals.',
    solution:
      'Crafted an airy light-surface workspace with inline keyboard triage, crisp tabular estimates, and calm status hierarchy.',
    previewKind: 'tasks',
  },
  {
    number: '03',
    title: 'Crypto Dashboard',
    summary: 'Real-time cryptocurrency tracking dashboard with live telemetry.',
    role: 'UI/UX Architect',
    year: '2025',
    stack: ['Figma', 'React', 'WebSockets', 'SVG Charts'],
    outcome: 'Sub-16ms Frame Updates for 40+ Market Pairs',
    challenge:
      'Traders experienced visual fatigue from overly saturated neon charts and unaligned order-book tables.',
    solution:
      'Built a low-glare obsidian grid with strictly aligned tabular numerals and high-contrast liquidity sparklines.',
    previewKind: 'crypto',
  },
  {
    number: '04',
    title: 'Aura Design System',
    summary: 'Multi-brand token library and accessible React component kit.',
    role: 'Design Systems Lead',
    year: '2025',
    stack: ['Figma Variables', 'Storybook', 'React', 'CSS'],
    outcome: '62% Faster Feature Delivery Across 4 Squads',
    challenge:
      'Four product teams maintained divergent button, form, and modal implementations.',
    solution:
      'Unified 48 primitives with automated Figma-to-CSS token sync and WCAG AA contrast validation.',
    previewKind: 'designsystem',
  },
  {
    number: '05',
    title: 'Pulse Wealth Mobile',
    summary: 'Personal portfolio allocation and cash-flow planning web app.',
    role: 'Senior UX Designer',
    year: '2025',
    stack: ['Figma', 'Prototyping', 'React', 'Tailwind CSS'],
    outcome: '+52% Weekly Active Retention',
    challenge:
      'First-time investors felt overwhelmed by dense brokerage terminology.',
    solution:
      'Replaced jargon with plain-language goal projections and interactive allocation sliders.',
    previewKind: 'fintech',
  },
  {
    number: '06',
    title: 'Kinetix Creative Studio',
    summary: 'Interactive agency flagship featuring gesture-scrubbed video.',
    role: 'Creative Technologist',
    year: '2026',
    stack: ['React', 'HTML5 Video', 'TypeScript', 'Motion'],
    outcome: '3.4x Average Session Engagement',
    challenge:
      'Static showreel embeds felt passive and disconnected from the agency brand voice.',
    solution:
      'Engineered horizontal cursor-scrubbed video staging paired with crisp editorial typography.',
    previewKind: 'studio',
  },
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [page, setPage] = useState<0 | 1>(0);
  const visibleProjects = page === 0 ? PROJECTS.slice(0, 3) : PROJECTS.slice(3, 6);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-11">
          <FadeUp delay={0} distance={12}>
            <p className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-2.5">
              06. Featured Projects
            </p>
          </FadeUp>
          <h2 className="font-heading text-3xl sm:text-4xl font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
            <MaskedWords
              text="Some of My Recent Work"
              className="justify-center"
            />
          </h2>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="cards grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F] hover:-translate-y-1 transition-transform duration-150 overflow-hidden flex flex-col"
              >
                {/* Mockup Viewport */}
                <div className="relative h-48 bg-[#F4F0E6] dark:bg-[#121520] border-b-2 border-[#111111] dark:border-[#E2E8F0]/80 overflow-hidden p-3">
                  <span className="absolute top-3 left-3 z-10 font-mono-code text-[11px] font-bold text-[#111111] bg-[#FEF08A] border-2 border-[#111111] px-2 py-0.5 tabular-nums">
                    {project.number}
                  </span>
                  <ProjectPreview kind={project.previewKind} />
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-black text-[#111111] dark:text-[#F5F2EB] mb-2 group-hover:text-[#2563EB] dark:group-hover:text-[#FEF08A] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#CBD5E1] font-medium leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t-2 border-[#111111] dark:border-white/20">
                    <span className="font-mono-code text-[11px] font-bold text-[#52525B] dark:text-[#94A3B8]">
                      {project.stack.slice(0, 2).join(' · ')}
                    </span>
                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 bg-[#FEF08A] hover:bg-[#FEF9C3] border-2 border-[#111111] px-2.5 py-1 text-xs font-bold text-[#111111] shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Brutalist Square Pagination */}
        <div
          className="flex items-center justify-center gap-3 mt-9"
          role="tablist"
          aria-label="Project showcase pages"
        >
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={page === idx}
              aria-label={`Show project set ${idx + 1}`}
              onClick={() => setPage(idx as 0 | 1)}
              className={`h-3 border-2 border-[#111111] dark:border-[#E2E8F0]/80 transition-all duration-150 cursor-pointer ${
                page === idx
                  ? 'w-10 bg-[#FEF08A] shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#3B82F6]'
                  : 'w-4 bg-white dark:bg-[#1B2030] hover:bg-[#2563EB]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectPreview({ kind }: { kind: ProjectItem['previewKind'] }) {
  if (kind === 'tasks') {
    return (
      <div className="w-full h-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/70 text-[#111111] dark:text-[#F5F2EB] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b-2 border-[#111111] dark:border-white/20 pb-2 pl-9">
          <div className="h-2.5 w-20 bg-[#111111] dark:bg-[#F5F2EB]" />
          <div className="flex gap-1.5">
            <span className="h-4 w-10 bg-[#2563EB] border border-[#111111]" />
            <span className="h-4 w-4 bg-[#FEF08A] border border-[#111111]" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2 flex-1">
          {['To Do', 'In Review', 'Shipped'].map((col, i) => (
            <div
              key={col}
              className="bg-[#F4F0E6] dark:bg-[#121520] p-2 border border-[#111111] dark:border-white/25 flex flex-col gap-1.5"
            >
              <span className="text-[9px] font-bold text-[#111111] dark:text-[#E2E8F0]">
                {col}
              </span>
              <div className="h-5 bg-white dark:bg-[#242B3D] border border-[#111111] dark:border-white/25" />
              {i < 2 && (
                <div className="h-5 bg-[#FEF08A] border border-[#111111]" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'crypto') {
    return (
      <div className="w-full h-full bg-[#1E3A8A] border-2 border-[#111111] dark:border-[#E2E8F0]/70 p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between pl-9">
          <span className="font-mono-code text-[10px] font-bold text-[#4ADE80] tabular-nums">
            BTC / USD +4.82%
          </span>
          <span className="font-mono-code text-[10px] font-bold text-white tabular-nums">
            $94,210.00
          </span>
        </div>
        <svg
          viewBox="0 0 240 80"
          className="w-full h-20 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M0 64 L30 56 L58 60 L88 38 L120 44 L152 24 L185 30 L215 12 L240 16 L240 80 L0 80 Z"
            fill="#4ADE80"
            fillOpacity="0.25"
          />
          <motion.path
            d="M0 64 L30 56 L58 60 L88 38 L120 44 L152 24 L185 30 L215 12 L240 16"
            fill="none"
            stroke="#4ADE80"
            strokeWidth="2.5"
            initial={{ pathLength: 0.25 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-3 bg-white/20" />
          <div className="h-3 bg-white/30" />
          <div className="h-3 bg-[#FEF08A]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/70 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between pl-9">
        <div className="h-2.5 w-16 bg-[#111111] dark:bg-[#F5F2EB]" />
        <div className="flex gap-1.5">
          <span className="h-2.5 w-6 bg-[#111111]/25 dark:bg-white/25" />
          <span className="h-2.5 w-6 bg-[#2563EB]" />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2.5 items-center my-auto">
        <div className="col-span-7 space-y-2">
          <div className="h-3 w-4/5 bg-[#111111] dark:bg-[#F5F2EB]" />
          <div className="h-2 w-full bg-[#111111]/25 dark:bg-white/25" />
          <div className="h-5 w-20 bg-[#FEF08A] border border-[#111111]" />
        </div>
        <div className="col-span-5 h-20 bg-[#2563EB] border-2 border-[#111111] flex items-center justify-center">
          <div className="w-9 h-9 bg-[#FEF08A] border-2 border-[#111111]" />
        </div>
      </div>
      <div className="flex gap-2">
        <div className="h-2 w-12 bg-[#111111]/25 dark:bg-white/25" />
        <div className="h-2 w-16 bg-[#111111]/15 dark:bg-white/15" />
      </div>
    </div>
  );
}
