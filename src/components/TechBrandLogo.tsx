import { motion } from 'motion/react';

export type TechLogoId =
  | 'js-ts'
  | 'javascript'
  | 'typescript'
  | 'c-cpp'
  | 'cpp'
  | 'html-css'
  | 'html'
  | 'css'
  | 'sql'
  | 'java'
  | 'python'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'nodejs'
  | 'figma'
  | 'motion'
  | 'firebase'
  | 'rest-api'
  | 'github-actions'
  | 'docker'
  | 'kubernetes'
  | 'argocd'
  | 'rancher'
  | 'keycloak'
  | 'cicd'
  | 'cloud'
  | 'gemini'
  | 'chatgpt'
  | 'claude'
  | 'deepseek'
  | 'ms-copilot'
  | 'git-github'
  | 'vscode'
  | 'postman'
  | 'figma-dev'
  | 'copilot'
  | 'jira'
  | 'antigravity'
  | 'lucide'
  | 'vite'
  | 'axios'
  | 'jwt'
  | 'eslint'
  | 'hackathon'
  | 'opensource';

export function getTechBoxColor(id: TechLogoId): string {
  switch (id) {
    case 'c-cpp':
    case 'cpp':
      return 'bg-[#DBEAFE]';
    case 'html':
    case 'html-css':
      return 'bg-[#FFEDD5]';
    case 'css':
      return 'bg-[#DBEAFE]';
    case 'javascript':
    case 'js-ts':
      return 'bg-[#FEF9C3]';
    case 'typescript':
      return 'bg-[#DBEAFE]';
    case 'python':
      return 'bg-[#E0F2FE]';
    case 'react':
      return 'bg-[#0369A1]';
    case 'nextjs':
      return 'bg-[#E2E8F0]';
    case 'tailwind':
      return 'bg-[#075985]';
    case 'nodejs':
      return 'bg-[#166534]';
    case 'docker':
      return 'bg-[#E0F2FE]';
    case 'kubernetes':
      return 'bg-[#1D4ED8]';
    case 'argocd':
      return 'bg-[#C2410C]';
    case 'rancher':
      return 'bg-[#0369A1]';
    case 'keycloak':
      return 'bg-[#065F46]';
    case 'cicd':
    case 'rest-api':
    case 'github-actions':
    case 'cloud':
      return 'bg-[#047857]';
    case 'git-github':
      return 'bg-[#FEE2E2]';
    case 'postman':
      return 'bg-[#FFEDD5]';
    case 'jira':
      return 'bg-[#DBEAFE]';
    case 'vscode':
      return 'bg-[#E0F2FE]';
    case 'claude':
      return 'bg-[#FFEDD5]';
    case 'copilot':
    case 'antigravity':
      return 'bg-[#B45309]';
    case 'figma':
    case 'figma-dev':
      return 'bg-[#FCE7F3]';
    case 'motion':
      return 'bg-[#5B21B6]';
    case 'chatgpt':
      return 'bg-[#D1FAE5]';
    case 'gemini':
      return 'bg-[#E0E7FF]';
    case 'deepseek':
      return 'bg-[#DBEAFE]';
    case 'ms-copilot':
      return 'bg-[#1E40AF]';
    case 'sql':
      return 'bg-[#1E3A8A]';
    case 'java':
      return 'bg-[#9A3412]';
    case 'hackathon':
      return 'bg-[#0E7490]';
    case 'opensource':
      return 'bg-[#5B21B6]';
    case 'firebase':
      return 'bg-[#FEF3C7]';
    case 'lucide':
      return 'bg-[#4C1D95]';
    case 'vite':
      return 'bg-[#EDE9FE]';
    case 'axios':
      return 'bg-[#4C1D95]';
    case 'jwt':
      return 'bg-[#FFE4E6]';
    case 'eslint':
      return 'bg-[#EDE9FE]';
  }
}

interface TechBrandLogoProps {
  id: TechLogoId;
  size?: 'sm' | 'md';
}

export function TechBrandLogo({ id, size = 'md' }: TechBrandLogoProps) {
  const cls = size === 'sm' ? 'w-3.5 h-3.5 shrink-0' : 'w-4.5 h-4.5 shrink-0';

  switch (id) {
    case 'js-ts':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          whileHover={{ scale: 1.15, rotate: -4 }}
          transition={{ duration: 0.2 }}
        >
          <rect x="2" y="4" width="11.5" height="11.5" rx="2.2" fill="#F7DF1E" />
          <text
            x="7.7"
            y="12.5"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="800"
            fill="#0F172A"
            fontFamily="monospace"
          >
            JS
          </text>
          <rect x="10.5" y="9" width="11.5" height="11.5" rx="2.2" fill="#3178C6" />
          <text
            x="16.2"
            y="17.5"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="monospace"
          >
            TS
          </text>
        </motion.svg>
      );

    case 'javascript':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, -3, 0, 3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path
            d="M10.4 15.8c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1l1.2-.8c.2.4.5.6.9.6.5 0 .7-.2.7-.9v-4.8h1.4v4.7Zm7.2.1c0 1.3-1 2.1-2.6 2.1-1.3 0-2.3-.6-2.8-1.4l1.2-.8c.4.6.9.9 1.6.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.3-1l-.5-.2c-1.3-.5-2-1.1-2-2.3 0-1.2 1-2.1 2.4-2.1 1 0 1.8.4 2.3 1.1l-1.1.7c-.3-.4-.7-.6-1.2-.6s-.9.3-.9.6c0 .4.3.6 1.1.9l.5.2c1.4.5 2.2 1.1 2.2 2.4Z"
            fill="#111827"
          />
        </motion.svg>
      );

    case 'typescript':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <path
            d="M6.2 11.4h5.4v1.55H9.75V18H8v-5.05H6.2V11.4Zm10.75 1.35a2.8 2.8 0 0 0-1.65-.5c-.75 0-1.2.3-1.2.77 0 .53.55.74 1.45 1.06 1.28.45 2.05.98 2.05 2.13 0 1.27-1.02 2.04-2.65 2.04-.95 0-1.88-.24-2.45-.63l.52-1.44c.53.36 1.25.59 1.9.59.73 0 1.15-.27 1.15-.74 0-.5-.43-.72-1.35-1.04-1.23-.43-2.12-.95-2.12-2.15 0-1.23 1-2.04 2.58-2.04.86 0 1.62.2 2.17.52l-.4 1.43Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      );

    case 'c-cpp':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z" fill="#00599C" />
          <path d="M12 2.2 20.5 7.1v9.8L12 21.8V12l8.5-4.9" fill="#004482" />
          <path d="M12 2.2 20.5 7.1 12 12 3.5 7.1 12 2.2Z" fill="#659AD2" />
          <path
            d="M15.4 10.2a4 4 0 1 0 0 3.6l-1.8-1a1.9 1.9 0 1 1 0-1.6l1.8-1Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      );

    case 'cpp':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z" fill="#00599C" />
          <path d="M12 2.2 20.5 7.1v9.8L12 21.8V12l8.5-4.9" fill="#004482" />
          <path d="M12 2.2 20.5 7.1 12 12 3.5 7.1 12 2.2Z" fill="#659AD2" />
          <path
            d="M13.3 10.1a3.7 3.7 0 1 0 0 3.8l-1.6-.95a1.8 1.8 0 1 1 0-1.9l1.6-.95Z"
            fill="#FFFFFF"
          />
          <path
            d="M15.6 11v2M14.6 12h2M18.6 11v2M17.6 12h2"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </motion.svg>
      );

    case 'html-css':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M3 3.5h9l-.8 15L7.5 20l-3.7-1.5L3 3.5Z" fill="#E34F26" />
          <path d="M12 3.5h9l-.8 15L16.5 20l-3.7-1.5L12 3.5Z" fill="#264DE4" />
          <path d="M5.5 7.5h4.2v1.6H7.2l.15 1.8h2.35v1.6H5.85L5.5 7.5Z" fill="#FFFFFF" />
          <path d="M14.3 7.5h4.2l-.35 5h-3.85v-1.6h2.35l.12-1.8H14.3V7.5Z" fill="#FFFFFF" />
        </motion.svg>
      );

    case 'html':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, 4, 0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.3v15.3l5.3-1.46L18.45 4.3H12Z" fill="#F16529" />
          <path
            d="M7.4 7.2h9.2l-.22 2.2H9.6l.2 2.2h6.35l-.55 5.3-3.6 1-3.6-1-.24-2.6h2.15l.12 1.25 1.57.42 1.57-.42.2-2.05H7.95L7.4 7.2Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      );

    case 'css':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, -4, 0, 4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z" fill="#264DE4" />
          <path d="M12 4.3v15.3l5.3-1.46L18.45 4.3H12Z" fill="#2965F1" />
          <path
            d="M7.3 7.2h9.4l-.2 2.1H9.7l.2 2.1h6.4l-.55 5.5-3.75 1.05-3.75-1.05-.24-2.5h2.15l.12 1.2 1.72.46 1.72-.46.2-2.1H7.7L7.3 7.2Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      );

    case 'sql':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#38BDF8" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" stroke="#93C5FD" strokeWidth="1.6" />
        </motion.svg>
      );

    case 'java':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M7 11.5h8.5v4.2a4.25 4.25 0 0 1-8.5 0v-4.2Z"
            fill="#FDBA74"
            fillOpacity="0.3"
            stroke="#FDBA74"
            strokeWidth="1.6"
          />
          <path
            d="M15.5 12.2h1.6a2 2 0 0 1 0 4h-1.6"
            stroke="#FDBA74"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M5.5 20.5h11.5M9.5 4.2c-.8 1 .8 2 0 3M13 3.5c-.8 1.1.8 2.2 0 3.4"
            stroke="#7DD3FC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>
      );

    case 'python':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12 3c-3.2 0-3 1.4-3 2.8v2.2h6v1H7.2C5.2 9 3.8 10.4 3.8 12.8c0 2.3 1.2 3.7 3.2 3.7h1.4v-2.1c0-1.5 1.3-2.9 2.9-2.9h4.6c1.2 0 2.1-1 2.1-2.2V5.8C18 4.1 16.5 3 12 3Z"
            fill="#3776AB"
          />
          <path
            d="M12 21c3.2 0 3-1.4 3-2.8V16H9v-1h7.8c2 0 3.4-1.4 3.4-3.8 0-2.3-1.2-3.7-3.2-3.7h-1.4v2.1c0 1.5-1.3 2.9-2.9 2.9H8.1C6.9 12.5 6 13.5 6 14.7v3.5C6 19.9 7.5 21 12 21Z"
            fill="#FFD43B"
          />
          <circle cx="10.2" cy="5.6" r="0.9" fill="#FFFFFF" />
          <circle cx="13.8" cy="18.4" r="0.9" fill="#1E293B" />
        </motion.svg>
      );

    case 'react':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#61DAFB" strokeWidth="1.45" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            stroke="#61DAFB"
            strokeWidth="1.45"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            stroke="#61DAFB"
            strokeWidth="1.45"
            transform="rotate(120 12 12)"
          />
          <circle cx="12" cy="12" r="1.9" fill="#61DAFB" />
        </motion.svg>
      );

    case 'nextjs':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="12" cy="12" r="9.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <path
            d="M8.8 16V8.3l7.8 9.9M15.2 8.3v4.8"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      );

    case 'tailwind':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ x: [0, 1.2, 0, -1.2, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12Z"
            fill="#38BDF8"
          />
        </motion.svg>
      );

    case 'nodejs':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z"
            fill="#4ADE80"
            fillOpacity="0.24"
            stroke="#86EFAC"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15.2V8.8l5 6.4V8.8"
            fill="none"
            stroke="#BBF7D0"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      );

    case 'figma':
    case 'figma-dev':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, 6, 0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2Z" fill="#FF7262" />
          <path d="M12 11.75a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Z" fill="#1ABCFE" />
          <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#A259FF" />
          <path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25Z" fill="#0ACF83" />
        </motion.svg>
      );

    case 'motion':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ x: [0, 1.5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M3 5h9l-4.5 7L12 19H3l4.5-7L3 5Z" fill="#FEF08A" />
          <path d="M12 5h9l-4.5 7L21 19h-9l4.5-7L12 5Z" fill="#C4B5FD" />
        </motion.svg>
      );

    case 'firebase':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M5.5 17.6 8.3 4.3c.2-.8 1.2-1 1.6-.2l2.3 4.3-6.7 9.2Z" fill="#FFA000" />
          <path d="m5.5 17.6 10.2-9.5c.6-.6 1.6-.2 1.8.6l1.1 8.9-6.6 3.8-6.5-3.8Z" fill="#FFCA28" />
          <path d="m5.5 17.6 7-7.1 2 3.9-9 3.2Z" fill="#F57C00" />
        </motion.svg>
      );

    case 'rest-api':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="6" cy="12" r="2.5" stroke="#6EE7B7" strokeWidth="1.7" />
          <circle cx="18" cy="6.5" r="2.5" stroke="#A7F3D0" strokeWidth="1.7" />
          <circle cx="18" cy="17.5" r="2.5" stroke="#A7F3D0" strokeWidth="1.7" />
          <path d="M8.2 10.8 15.6 7.5M8.2 13.2l7.4 3.3" stroke="#6EE7B7" strokeWidth="1.6" strokeLinecap="round" />
        </motion.svg>
      );

    case 'github-actions':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [0, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="7" cy="7" r="2.5" stroke="#6EE7B7" strokeWidth="1.7" />
          <circle cx="17" cy="17" r="2.5" stroke="#6EE7B7" strokeWidth="1.7" />
          <path d="M9.5 7h3.5a3 3 0 0 1 3 3v4.5M7 9.5V15a3 3 0 0 0 3 3h4.5" stroke="#A7F3D0" strokeWidth="1.7" strokeLinecap="round" />
        </motion.svg>
      );

    case 'docker':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ y: [0, -1.4, 0] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M4 13.5h15.5c-.4 3.7-3.4 6-7.7 6-4.5 0-7.4-2.3-7.8-6Z"
            fill="#2496ED"
          />
          <rect x="6" y="10" width="2.4" height="2.4" rx="0.4" fill="#0284C7" />
          <rect x="9.2" y="10" width="2.4" height="2.4" rx="0.4" fill="#0284C7" />
          <rect x="12.4" y="10" width="2.4" height="2.4" rx="0.4" fill="#0284C7" />
          <rect x="9.2" y="6.8" width="2.4" height="2.4" rx="0.4" fill="#2563EB" />
          <rect x="12.4" y="6.8" width="2.4" height="2.4" rx="0.4" fill="#2563EB" />
        </motion.svg>
      );

    case 'kubernetes':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M12 2.5 19.6 6.2l1.9 8.3-5.3 6.5H7.8l-5.3-6.5 1.9-8.3L12 2.5Z"
            fill="#93C5FD"
            fillOpacity="0.22"
            stroke="#DBEAFE"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.7" stroke="#FFFFFF" strokeWidth="1.5" />
          <path
            d="M12 6.2v3.1M12 14.7v3.1M7 9.2l2.6 1.5M14.4 13.3l2.6 1.5M17 9.2l-2.6 1.5M9.6 13.3 7 14.8"
            stroke="#DBEAFE"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </motion.svg>
      );

    case 'argocd':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="12" cy="12" r="8.5" fill="#FDBA74" fillOpacity="0.22" stroke="#FED7AA" strokeWidth="1.55" />
          <path
            d="M8.2 13.8c1-2.6 6.6-2.6 7.6 0M9.8 10.2h.01M14.2 10.2h.01"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M12 16.5v3" stroke="#86EFAC" strokeWidth="1.7" strokeLinecap="round" />
        </motion.svg>
      );

    case 'rancher':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M4.5 9.5c0-2 1.6-3.2 3.2-3.2h1.2l1.3 2.5h3.6l1.3-2.5h1.2c1.6 0 3.2 1.2 3.2 3.2v1.6c0 1.4-1.2 2.4-2.5 2.4v3.8h-2.5v-2.6h-5v2.6H7v-3.8c-1.3 0-2.5-1-2.5-2.4V9.5Z"
            fill="#BAE6FD"
            fillOpacity="0.28"
            stroke="#E0F2FE"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.svg>
      );

    case 'keycloak':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12 2.8 19.5 6.3v5.4c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6.3L12 2.8Z"
            fill="#6EE7B7"
            fillOpacity="0.22"
            stroke="#A7F3D0"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.2" r="2.1" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M12 12.3v4.4M12 15h2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>
      );

    case 'cicd':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M7.5 8.5A5.5 5.5 0 0 1 17 7.2M16.5 15.5A5.5 5.5 0 0 1 7 16.8"
            stroke="#A7F3D0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="m15 7.6 2.5-.2-.4-2.5M9 16.4l-2.5.2.4 2.5"
            stroke="#6EE7B7"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        </motion.svg>
      );

    case 'cloud':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M7.5 18.5h9.2a4.3 4.3 0 0 0 .5-8.57A5.6 5.6 0 0 0 6.3 8.8 4.4 4.4 0 0 0 7.5 18.5Z"
            fill="#A7F3D0"
            fillOpacity="0.28"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
        </motion.svg>
      );

    case 'gemini':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], rotate: [0, 8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <linearGradient id="skill-gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="55%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#DB2777" />
            </linearGradient>
          </defs>
          <path
            d="M12 2c.6 5.3 4.7 9.4 10 10-5.3.6-9.4 4.7-10 10-.6-5.3-4.7-9.4-10-10 5.3-.6 9.4-4.7 10-10Z"
            fill="url(#skill-gemini-grad)"
          />
        </motion.svg>
      );

    case 'chatgpt':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M21.2 10.1a4.7 4.7 0 0 0-.4-3.9 4.8 4.8 0 0 0-5.1-2.3A4.7 4.7 0 0 0 12.1 2a4.8 4.8 0 0 0-4.6 3.3 4.7 4.7 0 0 0-3.2 2.3 4.8 4.8 0 0 0 .6 5.6 4.7 4.7 0 0 0 .4 3.9 4.8 4.8 0 0 0 5.1 2.3A4.7 4.7 0 0 0 13.9 22a4.8 4.8 0 0 0 4.6-3.3 4.7 4.7 0 0 0 3.2-2.3 4.8 4.8 0 0 0-.5-6.3Z"
            stroke="#059669"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.1" stroke="#059669" strokeWidth="1.5" />
        </motion.svg>
      );

    case 'claude':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [0, 12, 0, -12, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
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
          className={cls}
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
          <path d="M7.5 15.6c1.5.9 3.6 1.2 5.7.6" stroke="#DBEAFE" strokeWidth="1.35" strokeLinecap="round" />
        </motion.svg>
      );

    case 'ms-copilot':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.1, 1] }}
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

    case 'git-github':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, 6, 0, -6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="m21.05 11.02-8.07-8.07a1.4 1.4 0 0 0-1.96 0L9.35 4.62l2.11 2.11a1.66 1.66 0 0 1 2.1 2.11l2.03 2.03a1.66 1.66 0 1 1-.99.93l-1.9-1.9v5a1.66 1.66 0 1 1-1.37-.06v-5.08a1.66 1.66 0 0 1-.9-2.18L8.35 5.62l-5.4 5.4a1.4 1.4 0 0 0 0 1.96l8.07 8.07a1.4 1.4 0 0 0 1.96 0l8.07-8.07a1.4 1.4 0 0 0 0-1.96Z"
            fill="#F05032"
          />
        </motion.svg>
      );

    case 'vscode':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M17.2 3.2 21 5v14l-3.8 1.8-7.4-6.9-4.5 3.4-2.1-1.1V7.8l2.1-1.1 4.5 3.4 7.4-6.9Zm-.3 4.6-4.5 4.2 4.5 4.2V7.8Z"
            fill="#007ACC"
          />
        </motion.svg>
      );

    case 'postman':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ rotate: [0, 8, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="12" cy="12" r="9" fill="#FF6C37" />
          <path
            d="M8.5 15.2 15.4 8.3M11.6 8.2h4v4"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.svg>
      );

    case 'copilot':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.2, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="4" y="8" width="16" height="9.5" rx="4.2" fill="#FEF08A" fillOpacity="0.28" stroke="#FEF08A" strokeWidth="1.6" />
          <path d="M9.2 12v2M14.8 12v2M9 5.5c1.8-.9 4.2-.9 6 0" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </motion.svg>
      );

    case 'jira':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ y: [0, -1, 0] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12.2 3.5h7.6c.4 0 .7.3.7.7v7.6l-3.6-3.6-4.7-4.7Z"
            fill="#2684FF"
          />
          <path
            d="M7.6 8.1h7.6v7.6l-3.6-3.6-4-4Z"
            fill="#0052CC"
          />
          <path
            d="M3.5 12.2h7.6v7.6l-7.6-7.6Z"
            fill="#2684FF"
          />
        </motion.svg>
      );

    case 'antigravity':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.6, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M12 3.5 19.5 19h-3.4l-1.5-3.3H9.4L7.9 19H4.5L12 3.5Z"
            fill="#FEF08A"
            fillOpacity="0.28"
            stroke="#FEF08A"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M10.4 13h3.2L12 9.2 10.4 13Z"
            fill="#FFFFFF"
          />
        </motion.svg>
      );

    case 'lucide':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M12 4.5a5.5 5.5 0 1 0 5.5 5.5" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#22D3EE" />
        </motion.svg>
      );

    case 'vite':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ y: [0, -1.4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M20.5 4.5 12 20.5 3.5 4.5 12 7.2l8.5-2.7Z" fill="#646CFF" />
          <path d="M15.8 4 11 12.6l2.4-.5L10.8 18l5.6-7.6-2.5.5L15.8 4Z" fill="#FFD62E" />
        </motion.svg>
      );

    case 'axios':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M5 17 12 4l7 13H5Z" stroke="#C4B5FD" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8.5 14h7" stroke="#67E8F9" strokeWidth="1.7" strokeLinecap="round" />
        </motion.svg>
      );

    case 'jwt':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <g stroke="#FB015B" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 3.5v5.2M12 15.3v5.2M5.2 7.4l4.5 2.6M14.3 14l4.5 2.6M18.8 7.4l-4.5 2.6M9.7 14l-4.5 2.6" />
          </g>
        </motion.svg>
      );

    case 'eslint':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" fill="#4B32C3" />
          <path d="M12 6.8 16.5 9.4v5.2L12 17.2l-4.5-2.6V9.4L12 6.8Z" fill="#8080F2" />
        </motion.svg>
      );

    case 'hackathon':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.5, 0], rotate: [0, -4, 0, 4, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M7 5h10v5a5 5 0 0 1-10 0V5Z"
            fill="#FEF08A"
            fillOpacity="0.28"
            stroke="#FEF08A"
            strokeWidth="1.6"
          />
          <path
            d="M7 6.5H4.5a1.5 1.5 0 0 0 0 3H7M17 6.5h2.5a1.5 1.5 0 0 1 0 3H17M12 15v4M9 19.5h6"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.svg>
      );

    case 'opensource':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="7" cy="6.5" r="2.2" stroke="#E9D5FF" strokeWidth="1.7" />
          <circle cx="7" cy="17.5" r="2.2" stroke="#E9D5FF" strokeWidth="1.7" />
          <circle cx="17.5" cy="11.5" r="2.2" stroke="#67E8F9" strokeWidth="1.7" />
          <path
            d="M7 8.7v6.6M9.2 7c2.8.5 5 2 6.2 3.2"
            stroke="#E9D5FF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </motion.svg>
      );
  }
}
