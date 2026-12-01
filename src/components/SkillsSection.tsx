import { useRef, useState } from 'react';
import { Cloud, Code2, Cpu, Layers, Sparkles, Terminal } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { FadeUp, MaskedWords } from './ScrollReveal';
import { getTechBoxColor, TechBrandLogo, type TechLogoId } from './TechBrandLogo';

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type CategoryId =
  | 'all'
  | 'languages'
  | 'frameworks'
  | 'devops'
  | 'tools'
  | 'design'
  | 'ai-models';

interface SkillEntry {
  logoId: TechLogoId;
  name: string;
  level: number;
}

interface SkillCategory {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  icon: typeof Code2;
  accentHex: string;
  barFillClass: string;
  skills: SkillEntry[];
}

const FILTER_TABS: Array<{ id: CategoryId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks & UI' },
  { id: 'devops', label: 'DevOps & Cloud' },
  { id: 'tools', label: 'Developer Tools' },
  { id: 'design', label: 'Design & Workflow' },
  { id: 'ai-models', label: 'AI Models Knowledge' },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: Code2,
    accentHex: '#2563EB',
    barFillClass: 'bg-[#2563EB]',
    skills: [
      { logoId: 'html', name: 'HTML', level: 95 },
      { logoId: 'css', name: 'CSS', level: 95 },
      { logoId: 'javascript', name: 'JavaScript', level: 92 },
      { logoId: 'typescript', name: 'TypeScript', level: 88 },
      { logoId: 'c-cpp', name: 'C', level: 85 },
      { logoId: 'cpp', name: 'C++', level: 84 },
      { logoId: 'python', name: 'Python', level: 82 },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & UI',
    icon: Cpu,
    accentHex: '#7C3AED',
    barFillClass: 'bg-[#7C3AED]',
    skills: [
      { logoId: 'react', name: 'React.js', level: 90 },
      { logoId: 'tailwind', name: 'Tailwind CSS', level: 94 },
      { logoId: 'nextjs', name: 'Next.js', level: 84 },
      { logoId: 'nodejs', name: 'Node.js', level: 80 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    icon: Cloud,
    accentHex: '#16A34A',
    barFillClass: 'bg-[#16A34A]',
    skills: [
      { logoId: 'docker', name: 'Docker', level: 85 },
      { logoId: 'kubernetes', name: 'Kubernetes', level: 80 },
      { logoId: 'argocd', name: 'ArgoCD (GitOps)', level: 78 },
      { logoId: 'rancher', name: 'Rancher', level: 75 },
      { logoId: 'keycloak', name: 'Keycloak (IAM/SSO)', level: 78 },
      { logoId: 'cicd', name: 'CI/CD Pipelines', level: 82 },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: Terminal,
    accentHex: '#FF4D2E',
    barFillClass: 'bg-[#FF4D2E]',
    skills: [
      { logoId: 'git-github', name: 'Git & GitHub', level: 92 },
      { logoId: 'postman', name: 'Postman', level: 88 },
      { logoId: 'jira', name: 'Jira', level: 75 },
      { logoId: 'vscode', name: 'VS Code', level: 95 },
      { logoId: 'claude', name: 'Claude Code', level: 85 },
      { logoId: 'copilot', name: 'GitHub Copilot', level: 85 },
      { logoId: 'antigravity', name: 'Antigravity IDE', level: 85 },
    ],
  },
  {
    id: 'design',
    title: 'Design & Workflow',
    icon: Layers,
    accentHex: '#2563EB',
    barFillClass: 'bg-[#2563EB]',
    skills: [
      { logoId: 'figma', name: 'Figma & UI/UX', level: 95 },
      { logoId: 'motion', name: 'Design Systems', level: 92 },
      { logoId: 'git-github', name: 'Git & Workflow', level: 86 },
    ],
  },
  {
    id: 'ai-models',
    title: 'AI Models Knowledge',
    icon: Sparkles,
    accentHex: '#0D9488',
    barFillClass: 'bg-[#0D9488]',
    skills: [
      { logoId: 'chatgpt', name: 'ChatGPT', level: 92 },
      { logoId: 'gemini', name: 'Gemini', level: 90 },
      { logoId: 'claude', name: 'Claude', level: 88 },
      { logoId: 'deepseek', name: 'DeepSeek', level: 85 },
      { logoId: 'ms-copilot', name: 'Microsoft Copilot', level: 85 },
    ],
  },
];

function SkillCategoryCard({
  category,
  cardIndex,
}: {
  category: SkillCategory;
  cardIndex: number;
}) {
  const Icon = category.icon;
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: (cardIndex % 2) * 0.08,
        ease: EASE_EXPO,
      }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F] p-5 sm:p-6 transition-transform duration-150 will-change-transform"
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: category.accentHex }}
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 border-b-2 border-[#111111] dark:border-[#E2E8F0]/60"
      />
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 mb-5 pb-3.5 border-b-2 border-[#111111] dark:border-white/20 pt-1">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: -6, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            style={{ backgroundColor: category.accentHex }}
            className="w-9 h-9 text-white border-2 border-[#111111] flex items-center justify-center shrink-0"
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </motion.div>
          <h3 className="font-heading text-base sm:text-lg font-black text-[#111111] dark:text-[#F5F2EB] tracking-tight">
            {category.title}
          </h3>
        </div>
        <span className="font-mono-code text-xs font-bold tabular-nums text-[#52525B] dark:text-[#94A3B8]">
          {category.skills.length} skills
        </span>
      </div>

      {/* Animated Progress List with Tech Logos */}
      <div className="space-y-4">
        {category.skills.map((skill, idx) => {
          const isRowHovered = hoveredSkill === skill.name;
          return (
            <div
              key={skill.name}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="group/row"
            >
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      type: 'spring',
                      stiffness: 280,
                      damping: 20,
                      delay: 0.04 + idx * 0.045,
                    }}
                    className={`inline-flex items-center justify-center w-6 h-6 ${getTechBoxColor(skill.logoId)} border border-[#111111] shrink-0 transition-transform duration-150 ${
                      isRowHovered ? 'scale-110 -rotate-6' : ''
                    }`}
                  >
                    <TechBrandLogo id={skill.logoId} size="sm" />
                  </motion.span>
                  <span
                    className={`text-xs sm:text-[13px] font-bold truncate transition-colors duration-150 ${
                      isRowHovered
                        ? 'text-[#2563EB] dark:text-[#FEF08A]'
                        : 'text-[#111111] dark:text-[#F5F2EB]'
                    }`}
                  >
                    {skill.name}
                  </span>
                </div>
                <span className="font-mono-code text-xs font-bold tabular-nums shrink-0 text-[#111111] dark:text-[#E2E8F0]">
                  {skill.level}%
                </span>
              </div>

              <div className="relative h-2.5 w-full bg-[#F4F0E6] dark:bg-[#121520] border border-[#111111] dark:border-[#E2E8F0]/60 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: skill.level / 100 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + idx * 0.05,
                    ease: EASE_EXPO,
                  }}
                  style={{ willChange: 'transform' }}
                  className={`h-full w-full origin-left ${category.barFillClass}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 25%'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const subtleShiftY = useTransform(smoothScroll, [0, 1], [18, -14]);

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl">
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
                02. Skills
              </span>
            </div>
          </FadeUp>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.12] mb-3 text-[#111111] dark:text-[#F5F2EB]">
            <span className="inline-flex flex-wrap gap-x-[0.25em]">
              <MaskedWords text="My" className="text-[#111111] dark:text-[#F5F2EB]" />
              <MaskedWords
                text="Technical Arsenal"
                delay={0.07}
                className="text-[#2563EB] dark:text-[#60A5FA]"
              />
            </span>
          </h2>

          <FadeUp delay={0.14} distance={12}>
            <p className="text-[#3F3F46] dark:text-[#CBD5E1] text-sm sm:text-base leading-relaxed font-medium">
              Technologies and AI models I work with to design and build modern
              web experiences.
            </p>
          </FadeUp>
        </div>

        {/* Category Filter Tabs */}
        <FadeUp delay={0.18} distance={10}>
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-2.5 mb-8"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative px-4 py-1.5 border-2 border-[#111111] dark:border-[#E2E8F0]/80 text-xs sm:text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'bg-[#FEF08A] text-[#111111] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#3B82F6]'
                      : 'bg-white dark:bg-[#1B2030] text-[#111111] dark:text-[#F5F2EB] hover:bg-[#FEF08A]/45 dark:hover:bg-[#FEF08A] dark:hover:text-[#111111] shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F]'
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </FadeUp>

        {/* Scroll-Responsive Categorized Cards Grid */}
        <motion.div
          style={{ y: subtleShiftY }}
          className={`grid grid-cols-1 ${
            visibleCategories.length > 1
              ? 'md:grid-cols-2'
              : 'md:grid-cols-1 max-w-2xl'
          } gap-6 will-change-transform`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
                cardIndex={idx}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
