import React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Top hairline reading/scroll progress indicator
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-40 h-[3px] origin-left bg-[#2563EB] dark:bg-[#FEF08A] pointer-events-none"
    />
  );
}

/**
 * Masked word-by-word editorial text reveal on scroll
 */
interface MaskedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function MaskedWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: MaskedTextProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.3 },
                })}
            transition={{
              duration: 0.6,
              delay: delay + idx * stagger,
              ease: EASE_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * 3D perspective word-by-word entrance + live scroll-driven 3D tilt/depth
 */
interface Scroll3DWordItemProps {
  word: string;
  index: number;
  total: number;
  delay: number;
  stagger: number;
  scrollProgress: MotionValue<number>;
  highlight?: boolean;
}

function Scroll3DWordItem({
  word,
  index,
  total,
  delay,
  stagger,
  scrollProgress,
  highlight = false,
}: Scroll3DWordItemProps) {
  const centerOffset = index - (total - 1) / 2;
  const rotateX = useTransform(
    scrollProgress,
    [0, 0.85],
    [0, 32 + index * 3.5]
  );
  const rotateY = useTransform(
    scrollProgress,
    [0, 0.85],
    [0, centerOffset * -7]
  );
  const y = useTransform(scrollProgress, [0, 0.85], [0, -24 - index * 6]);
  const scale = useTransform(scrollProgress, [0, 0.85], [1, 0.88]);
  const opacity = useTransform(scrollProgress, [0.15, 0.85], [1, 0.18]);

  return (
    <motion.span
      style={{ rotateX, rotateY, y, scale, opacity }}
      className="inline-block [transform-style:preserve-3d]"
    >
      <motion.span
        className={`inline-block origin-bottom ${
          highlight
            ? 'bg-[#FEF08A] text-[#111111] px-2.5 py-0.5 border-[3px] border-[#111111] dark:border-[#FEF08A] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#3B82F6]'
            : ''
        }`}
        initial={{ opacity: 0, rotateX: -78, y: 28, scale: 0.92 }}
        animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        whileHover={{
          rotateX: -12,
          rotateY: centerOffset >= 0 ? 8 : -8,
          scale: 1.06,
        }}
        transition={{
          duration: 0.72,
          delay: delay + index * stagger,
          ease: EASE_EXPO,
        }}
      >
        {word}
      </motion.span>
    </motion.span>
  );
}

interface Scroll3DWordsProps {
  words: Array<{ text: string; highlight?: boolean }>;
  scrollProgress: MotionValue<number>;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function Scroll3DWords({
  words,
  scrollProgress,
  className = '',
  delay = 0,
  stagger = 0.06,
}: Scroll3DWordsProps) {
  return (
    <span
      className={`inline-flex flex-wrap gap-x-[0.26em] [perspective:1000px] [transform-style:preserve-3d] ${className}`}
    >
      {words.map((item, idx) => (
        <Scroll3DWordItem
          key={`${item.text}-${idx}`}
          word={item.text}
          index={idx}
          total={words.length}
          delay={delay}
          stagger={stagger}
          scrollProgress={scrollProgress}
          highlight={item.highlight}
        />
      ))}
    </span>
  );
}

/**
 * Clean upward fade-slide block for eyebrows, paragraphs, and cards
 */
interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  immediate?: boolean;
}

export function FadeUp({
  children,
  className = '',
  delay = 0,
  distance = 20,
  immediate = false,
}: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.18 },
          })}
      transition={{
        duration: 0.55,
        delay,
        ease: EASE_EXPO,
      }}
    >
      {children}
    </motion.div>
  );
}
