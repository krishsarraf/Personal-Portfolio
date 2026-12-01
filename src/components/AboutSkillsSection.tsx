import { Award, Briefcase, Code2, Smile, User } from 'lucide-react';
import { motion } from 'motion/react';
import { FadeUp, MaskedWords } from './ScrollReveal';

interface AboutSkillsSectionProps {
  onLearnMore: () => void;
}

const STATS = [
  {
    value: '1+',
    label: 'Years Experience',
    icon: Briefcase,
    iconBg: 'bg-[#FEF08A]',
  },
  {
    value: '10+',
    label: 'Projects Completed',
    icon: Code2,
    iconBg: 'bg-[#93C5FD]',
  },
  {
    value: '8+',
    label: 'Happy Clients',
    icon: Smile,
    iconBg: 'bg-[#4ADE80]',
  },
  {
    value: '100%',
    label: 'Client Satisfaction',
    icon: Award,
    iconBg: 'bg-[#FDBA74]',
  },
];

export function AboutSkillsSection({ onLearnMore }: AboutSkillsSectionProps) {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] dark:border-[#E2E8F0]/80 bg-white dark:bg-[#1B2030] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <FadeUp delay={0} distance={12}>
            <p className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] dark:text-[#60A5FA] mb-3">
              01. About Me
            </p>
          </FadeUp>
          <h2 className="font-heading text-3xl sm:text-4xl font-black tracking-tight text-[#111111] dark:text-[#F5F2EB] leading-[1.16] mb-5 text-balance">
            <MaskedWords text="Hello! I'm Krish Sarraf" />
          </h2>
          <FadeUp delay={0.14} distance={14}>
            <div className="space-y-4 text-[#27272A] dark:text-[#CBD5E1] text-sm sm:text-[15px] leading-relaxed mb-6">
              <p>
                I am{' '}
                <strong className="font-bold text-[#111111] dark:text-white">
                  Krish Sarraf
                </strong>
                , a BITM student at{' '}
                <strong className="font-bold text-[#111111] dark:text-white">
                  Birgunj Public College
                </strong>{' '}
                affiliated with Tribhuvan University. I have a background in
                Management with Computer Science and a strong interest in IT,
                technology, and digital innovation. I am a quick learner,
                hardworking, and always eager to improve my skills and
                knowledge.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.22} distance={14}>
            <div className="bg-[#FEF08A] border-2 border-[#111111] dark:border-[#FEF08A] shadow-[5px_5px_0px_#111111] dark:shadow-[5px_5px_0px_#3B82F6] px-4 py-3.5 mb-7">
              <p className="text-sm text-[#111111] leading-relaxed font-medium">
                <strong className="font-extrabold uppercase tracking-wide mr-1">
                  My Goal:
                </strong>
                To build a successful career in the IT industry, continuously
                expand my technical knowledge, and contribute to innovative
                technology-driven solutions.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.28} distance={14}>
            <button
              type="button"
              onClick={onLearnMore}
              className="inline-flex items-center gap-2 bg-[#F4F0E6] dark:bg-[#121520] hover:bg-[#FEF08A] dark:hover:bg-[#FEF08A] text-[#111111] dark:text-[#F5F2EB] dark:hover:text-[#111111] border-2 border-[#111111] dark:border-[#E2E8F0]/80 shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#07090F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-sm font-bold px-5 py-2.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
            >
              <span>Learn More About Me</span>
              <User className="w-4 h-4" aria-hidden="true" />
            </button>
          </FadeUp>
        </div>

        {/* Right 2x2 Metrics Grid */}
        <div className="lg:col-span-5 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 border-2 border-[#111111] dark:border-[#E2E8F0]/80 bg-[#F4F0E6] dark:bg-[#121520] shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#07090F]">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            const borderClasses = [
              'sm:border-r-2 sm:border-b-2 border-b-2 border-[#111111] dark:border-[#E2E8F0]/60',
              'border-b-2 border-[#111111] dark:border-[#E2E8F0]/60',
              'sm:border-r-2 border-b-2 sm:border-b-0 border-[#111111] dark:border-[#E2E8F0]/60',
              '',
            ][idx];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group p-6 sm:p-7 flex items-center gap-4 bg-white dark:bg-[#121520] hover:bg-[#FFFDF7] dark:hover:bg-[#1E2436] transition-colors ${borderClasses}`}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className={`w-11 h-11 ${stat.iconBg} border-2 border-[#111111] flex items-center justify-center shrink-0`}
                >
                  <Icon
                    className="w-5 h-5 text-[#111111]"
                    aria-hidden="true"
                  />
                </motion.div>
                <div>
                  <p className="font-heading text-2xl sm:text-3xl font-black text-[#111111] dark:text-[#F5F2EB] tabular-nums leading-none mb-1.5">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#52525B] dark:text-[#94A3B8]">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
