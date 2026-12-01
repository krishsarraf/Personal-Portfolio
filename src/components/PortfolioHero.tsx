import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { FadeUp, Scroll3DWords } from './ScrollReveal';
import { getTechBoxColor, TechBrandLogo, type TechLogoId } from './TechBrandLogo';

const PROFILE_DIRECT_LINKS = [
  {
    label: 'GitHub',
    handle: 'github.com/krishsarraf',
    href: 'https://github.com/krishsarraf',
    icon: Github,
    iconBox: 'bg-[#4F46E5] text-white',
    external: true,
  },
  {
    label: 'LinkedIn',
    handle: 'in/krish-sarraf',
    href: 'https://www.linkedin.com/in/krish-sarraf-8874783a9/',
    icon: Linkedin,
    iconBox: 'bg-[#0A66C2] text-white',
    external: true,
  },
  {
    label: 'Instagram',
    handle: '@krishsarraf__',
    href: 'https://www.instagram.com/krishsarraf__/?hl=en',
    icon: Instagram,
    iconBox: 'bg-[#E1306C] text-white',
    external: true,
  },
  {
    label: 'Facebook',
    handle: 'krishsarraf01',
    href: 'https://www.facebook.com/krishsarraf01',
    icon: Facebook,
    iconBox: 'bg-[#1877F2] text-white',
    external: true,
  },
  {
    label: 'Email',
    handle: 'krishsarraf70@gmail.com',
    href: 'mailto:krishsarraf70@gmail.com',
    icon: Mail,
    iconBox: 'bg-[#FEF08A] text-[#111111]',
    external: false,
  },
];

interface PortfolioHeroProps {
  onDownloadCV: () => void;
}

const SENSITIVITY = 0.8;
const PORTRAIT_VIDEO_SRC = '/assets/character-portrait.webm';

export function PortfolioHero({ onDownloadCV }: PortfolioHeroProps) {
  const [showDirectLinks, setShowDirectLinks] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  const { scrollYProgress: heroScrollRaw } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroScroll = useSpring(heroScrollRaw, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const commitSeek = useCallback((video: HTMLVideoElement, nextTime: number) => {
    isSeekingRef.current = true;
    video.currentTime = nextTime;
  }, []);

  const scrubByDelta = useCallback(
    (delta: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }
      if (delta === 0) return;

      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      const clamped = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + offset)
      );
      targetTimeRef.current = clamped;

      if (!isSeekingRef.current && video.readyState >= 1) {
        commitSeek(video, clamped);
      }
    },
    [commitSeek]
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }
      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;
      scrubByDelta(delta);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        prevXRef.current = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const currentX = e.touches[0].clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }
      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;
      scrubByDelta(delta);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [scrubByDelta]);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    isSeekingRef.current = false;
    if (!video) return;

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.005) {
      commitSeek(video, targetTimeRef.current);
    }
  }, [commitSeek]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    targetTimeRef.current = 0;
    video.currentTime = 0.001;
  }, []);

  const handleScrollToWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#F4F0E6] dark:bg-[#121520] transition-colors duration-200"
    >
      {/* Crisp Brutalist Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(17,17,17,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,17,17,0.06)_1px,transparent_1px)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
        {/* Left Column: Copy, CTAs, Tech Stack */}
        <div className="lg:col-span-7 relative z-10">
          <FadeUp immediate delay={0.04} distance={12}>
            <p className="font-mono-code text-xs font-bold tracking-[0.14em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-3.5">
              BITM Student · Aspiring IT Professional · Technology Enthusiast
            </p>
          </FadeUp>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#111111] dark:text-[#F5F2EB] leading-[1.12] mb-5 text-balance [perspective:1100px]">
            <Scroll3DWords
              words={[
                { text: 'Hi,' },
                { text: "I'm" },
                { text: 'Krish', highlight: true },
              ]}
              scrollProgress={heroScroll}
              delay={0.08}
              stagger={0.07}
            />
            <br />
            <Scroll3DWords
              words={[
                { text: 'I' },
                { text: 'build' },
                { text: 'things' },
                { text: 'for' },
                { text: 'the' },
                { text: 'web.' },
              ]}
              scrollProgress={heroScroll}
              delay={0.22}
              stagger={0.055}
            />
          </h1>

          <FadeUp immediate delay={0.34} distance={14}>
            <p className="text-[#27272A] dark:text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-xl mb-7 font-medium">
              I&apos;m a passionate Web Developer, Graphic Designer, and UI/UX
              Designer, specializing in building responsive websites, creating
              eye-catching designs, and crafting intuitive user interfaces that
              deliver exceptional digital experiences using modern technologies.
            </p>
          </FadeUp>

          <FadeUp immediate delay={0.42} distance={14}>
            <div className="mb-10">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleScrollToWork}
                  className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-sm font-bold px-6 py-3 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111] focus-visible:outline-offset-2"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onDownloadCV}
                  className="inline-flex items-center gap-2 bg-white dark:bg-[#1B2030] hover:bg-[#F4F0E6] dark:hover:bg-[#242B3D] text-[#111111] dark:text-[#F5F2EB] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-sm font-bold px-6 py-3 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
                >
                  <span>Download CV</span>
                  <Download
                    className="w-4 h-4 text-[#111111] dark:text-[#FEF08A]"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setShowDirectLinks((prev) => !prev)}
                  aria-expanded={showDirectLinks}
                  className={`inline-flex items-center gap-2 text-sm font-bold px-5 py-3 border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 ${
                    showDirectLinks
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#FEF08A] hover:bg-[#FEF9C3] text-[#111111]'
                  }`}
                >
                  <span>Touch Me</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      showDirectLinks ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {showDirectLinks && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-4 bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 p-4 shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F]"
                  >
                    <div className="flex items-center justify-between gap-3 mb-3 pb-2 border-b-2 border-[#111111] dark:border-white/20">
                      <span className="font-mono-code text-[11px] font-bold tracking-[0.14em] uppercase text-[#111111] dark:text-[#FEF08A]">
                        Profile Direct Links
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowDirectLinks(false)}
                        aria-label="Close profile direct links"
                        className="p-1 border-2 border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520] text-[#111111] dark:text-[#F5F2EB] hover:bg-[#FEF08A] dark:hover:text-[#111111] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PROFILE_DIRECT_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="group flex items-center justify-between gap-3 bg-[#F4F0E6] dark:bg-[#121520] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#07090F] px-3.5 py-2.5 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-7 h-7 ${item.iconBox} border border-[#111111] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-3`}
                              >
                                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                <span className="block text-xs font-bold text-[#111111] dark:text-[#F5F2EB] group-hover:text-[#111111]">
                                  {item.label}
                                </span>
                                <span className="block text-[11px] text-[#3F3F46] dark:text-[#94A3B8] group-hover:text-[#27272A] truncate">
                                  {item.handle}
                                </span>
                              </div>
                            </div>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F2EB] group-hover:text-[#111111] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>

          <FadeUp immediate delay={0.5} distance={14}>
            <div>
              <p className="font-mono-code text-[11px] font-bold tracking-[0.14em] uppercase text-[#52525B] dark:text-[#94A3B8] mb-3.5">
                Technologies I Work With
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {HERO_TECHNOLOGIES.map((tech, idx) => (
                  <motion.a
                    key={tech.label}
                    href="#skills"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('skills')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    initial={{ opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.42 + idx * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    title={tech.label}
                    className="group flex items-center gap-2 px-2.5 py-1.5 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#07090F] transition-colors cursor-pointer"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 ${getTechBoxColor(tech.logoId)} border border-[#111111] shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6`}
                    >
                      <TechBrandLogo id={tech.logoId} size="sm" />
                    </span>
                    <span className="text-xs font-bold text-[#111111] dark:text-[#F5F2EB] group-hover:text-[#111111]">
                      {tech.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp immediate delay={0.58} distance={14}>
            <div className="mt-6 pt-5 border-t-2 border-[#111111]/20 dark:border-white/15">
              <p className="font-mono-code text-[11px] font-bold tracking-[0.14em] uppercase text-[#52525B] dark:text-[#94A3B8] mb-3.5">
                AI Models Knowledge
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
                {AI_MODELS.map((model, idx) => (
                  <motion.a
                    key={model.id}
                    href="#skills"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('skills')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    initial={{ opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.52 + idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    title={model.name}
                    className="group flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#1B2030] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#07090F] transition-colors cursor-pointer"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 ${model.iconBg} border border-[#111111] shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6`}
                    >
                      <AiModelLogo id={model.id} />
                    </span>
                    <span className="text-xs font-bold text-[#111111] dark:text-[#F5F2EB] group-hover:text-[#111111]">
                      {model.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Right Column: Interactive Mouse-Scrub Character Seated in Brutalist Frame + </> Code Card */}
        <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end justify-center">
          <div className="flex flex-col items-center w-full max-w-[360px]">
            <div className="relative w-[290px] h-[345px] sm:w-[330px] sm:h-[395px] flex items-end justify-center">
              {/* Crisp 5x5 cobalt square dot grid top-right */}
              <div
                aria-hidden="true"
                className="absolute top-3 -right-5 grid grid-cols-5 gap-2.5 opacity-70"
              >
                {Array.from({ length: 25 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-1.5 h-1.5 bg-[#2563EB] dark:bg-[#FEF08A]"
                  />
                ))}
              </div>

              {/* Outer concentric dashed ring framing the circle */}
              <div
                aria-hidden="true"
                className="absolute bottom-[-16px] sm:bottom-[-18px] left-1/2 -translate-x-1/2 w-[322px] h-[322px] sm:w-[366px] sm:h-[366px] rounded-full border-2 border-dashed border-[#111111]/45 dark:border-[#FEF08A]/45 pointer-events-none"
              />

              {/* Main Brutalist Signal Yellow Circle Backdrop */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[290px] h-[290px] sm:w-[330px] sm:h-[330px] rounded-full bg-[#FEF08A] border-[3px] border-[#111111] dark:border-[#FEF08A] shadow-[8px_8px_0px_#111111] dark:shadow-[8px_8px_0px_#3B82F6]"
              />

              {/* Pop-out Character Container: open at top for hair, rounded-b-full matches circle curve */}
              <div className="relative z-10 w-[290px] h-[345px] sm:w-[330px] sm:h-[395px] rounded-b-full overflow-hidden flex justify-center items-start">
                <video
                  ref={videoRef}
                  src={PORTRAIT_VIDEO_SRC}
                  muted
                  playsInline
                  preload="auto"
                  onSeeked={handleSeeked}
                  onLoadedMetadata={handleLoadedMetadata}
                  className="w-[290px] sm:w-[330px] h-[515px] sm:h-[586px] max-w-none -mt-[14px] sm:-mt-[16px] object-cover object-top pointer-events-none select-none"
                />
              </div>

              {/* Crisp hand-drawn arrow pointing toward character */}
              <svg
                aria-hidden="true"
                viewBox="0 0 64 76"
                fill="none"
                className="hidden sm:block absolute -left-11 bottom-12 w-11 h-13 text-[#111111] dark:text-[#FEF08A] z-20"
              >
                <path
                  d="M28 68C12 64 6 46 20 38C30 32 34 45 24 49C14 52 8 34 26 10"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M17 13L27 8L28 19"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* </> Code card placed cleanly in the open space below the circle */}
            <FadeUp immediate delay={0.38} distance={16} className="w-full">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 w-full bg-white dark:bg-[#1B2030] border-2 border-[#111111] dark:border-[#E2E8F0]/80 overflow-hidden shadow-[6px_6px_0px_#2563EB]"
              >
                <div className="flex items-center justify-between bg-[#2563EB] border-b-2 border-[#111111] dark:border-[#E2E8F0]/80 px-4 py-2.5">
                  <span className="font-mono-code text-xs font-bold text-[#FEF08A]">
                    &lt;/&gt; Code
                  </span>
                  <span className="font-mono-code text-[11px] font-bold text-white">
                    developer.ts
                  </span>
                </div>
                <pre className="p-4 font-mono-code text-[11.5px] leading-[1.6] text-[#111111] dark:text-[#F5F2EB] overflow-x-auto bg-[#FFFDF7] dark:bg-[#161B29]">
                  <code>
                    <span className="font-bold text-[#2563EB] dark:text-[#60A5FA]">const</span> developer = {'{'}
                    {'\n'}
                    {'  '}name:{' '}
                    <span className="font-bold text-[#15803D] dark:text-[#4ADE80]">&quot;Krish&quot;</span>,
                    {'\n'}
                    {'  '}skills: [
                    <span className="font-bold text-[#7C3AED] dark:text-[#C4B5FD]">&quot;UI/UX&quot;</span>,{' '}
                    <span className="font-bold text-[#7C3AED] dark:text-[#C4B5FD]">&quot;Figma&quot;</span>,{' '}
                    <span className="font-bold text-[#7C3AED] dark:text-[#C4B5FD]">&quot;React&quot;</span>],
                    {'\n'}
                    {'  '}passion:{' '}
                    <span className="font-bold text-[#DC2626] dark:text-[#FCA5A5]">
                      &quot;Building things for the web&quot;
                    </span>
                    {'\n'}
                    {'}'};
                  </code>
                </pre>
              </motion.div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

const HERO_TECHNOLOGIES: Array<{
  logoId: TechLogoId;
  label: string;
}> = [
  { logoId: 'c-cpp', label: 'C' },
  { logoId: 'cpp', label: 'C++' },
  { logoId: 'html', label: 'HTML' },
  { logoId: 'css', label: 'CSS' },
  { logoId: 'javascript', label: 'JavaScript' },
  { logoId: 'python', label: 'Python' },
];

type AiModelId =
  | 'chatgpt'
  | 'gemini'
  | 'claude'
  | 'deepseek'
  | 'ms-copilot'
  | 'perplexity';

const AI_MODELS: Array<{
  id: AiModelId;
  name: string;
  iconBg: string;
}> = [
  { id: 'chatgpt', name: 'ChatGPT', iconBg: 'bg-[#D1FAE5]' },
  { id: 'gemini', name: 'Gemini', iconBg: 'bg-[#E0E7FF]' },
  { id: 'claude', name: 'Claude', iconBg: 'bg-[#FFEDD5]' },
  { id: 'deepseek', name: 'DeepSeek', iconBg: 'bg-[#DBEAFE]' },
  { id: 'ms-copilot', name: 'Microsoft Copilot', iconBg: 'bg-[#1E40AF]' },
  { id: 'perplexity', name: 'Perplexity', iconBg: 'bg-[#CFFAFE]' },
];

function AiModelLogo({ id }: { id: AiModelId }) {
  switch (id) {
    case 'chatgpt':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4 origin-center"
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M21.2 10.1a4.7 4.7 0 0 0-.4-3.9 4.8 4.8 0 0 0-5.1-2.3A4.7 4.7 0 0 0 12.1 2a4.8 4.8 0 0 0-4.6 3.3 4.7 4.7 0 0 0-3.2 2.3 4.8 4.8 0 0 0 .6 5.6 4.7 4.7 0 0 0 .4 3.9 4.8 4.8 0 0 0 5.1 2.3A4.7 4.7 0 0 0 13.9 22a4.8 4.8 0 0 0 4.6-3.3 4.7 4.7 0 0 0 3.2-2.3 4.8 4.8 0 0 0-.5-6.3Z"
            stroke="#059669"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" stroke="#059669" strokeWidth="1.5" />
        </motion.svg>
      );

    case 'gemini':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4 origin-center"
          aria-hidden="true"
          animate={{ scale: [1, 1.14, 1], rotate: [0, 8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <linearGradient id="gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="55%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#DB2777" />
            </linearGradient>
          </defs>
          <path
            d="M12 2c.6 5.3 4.7 9.4 10 10-5.3.6-9.4 4.7-10 10-.6-5.3-4.7-9.4-10-10 5.3-.6 9.4-4.7 10-10Z"
            fill="url(#gemini-grad)"
          />
        </motion.svg>
      );

    case 'claude':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4 origin-center"
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [0, 12, 0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <g stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 3.2v4.2M12 16.6v4.2M3.2 12h4.2M16.6 12h4.2M5.8 5.8l3 3M15.2 15.2l3 3M18.2 5.8l-3 3M8.8 15.2l-3 3" />
          </g>
          <circle cx="12" cy="12" r="2" fill="#F59E0B" />
        </motion.svg>
      );

    case 'deepseek':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M19.8 10.6c-.8-3-3.5-5.1-6.8-5.1-3.3 0-6.1 2.2-7 5.2-.9-.6-2-.8-3-.4.6 1.5 1.3 2.5 2.4 3.2 1 3.1 4 5.2 7.5 5.2 4.3 0 7.7-3.1 7.7-7 0-.4-.3-.8-.8-1.1Z"
            fill="#2563EB"
          />
          <circle cx="14.6" cy="10.2" r="1.15" fill="#FFFFFF" />
          <path
            d="M7.5 15.6c1.5.9 3.6 1.2 5.7.6"
            stroke="#DBEAFE"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </motion.svg>
      );

    case 'ms-copilot':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M5.5 14.5c0-3.2 2.4-6.2 5.6-7.3 1.8-.6 3.5.3 4 2.1l.8 3.2c.4 1.6-1 3.2-2.7 3.2H8.5c-1.7 0-3-.9-3-1.2Z"
            fill="#38BDF8"
            fillOpacity="0.95"
          />
          <path
            d="M18.5 9.5c0 3.2-2.4 6.2-5.6 7.3-1.8.6-3.5-.3-4-2.1l-.8-3.2c-.4-1.6 1-3.2 2.7-3.2h4.7c1.7 0 3 .9 3 1.2Z"
            fill="#FDE047"
            fillOpacity="0.95"
          />
        </motion.svg>
      );

    case 'perplexity':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4 origin-center"
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [0, 6, 0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12 3v18M4.8 7.2l14.4 9.6M19.2 7.2 4.8 16.8"
            stroke="#0891B2"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M7.2 4.6 12 8.2l4.8-3.6v4.6H7.2V4.6ZM7.2 19.4 12 15.8l4.8 3.6v-4.6H7.2v4.6Z"
            stroke="#0E7490"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </motion.svg>
      );
  }
}
