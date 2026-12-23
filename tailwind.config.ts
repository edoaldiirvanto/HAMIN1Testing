import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';

const pair = (bg: string, fg: string) => ({ bg, fg });

const semanticPairs = {
  success: pair('#DCFCE7', '#14532D'),
  warning: pair('#FEF3C7', '#78350F'),
  indigo: pair('#E0E7FF', '#312E81'),
  blue: pair('#DBEAFE', '#1E40AF'),
  purple: pair('#F3E8FF', '#6B21A8'),
  orange: pair('#FFEDD5', '#9A3412'),
  teal: pair('#CCFBF1', '#115E59'),
};

const semanticColors: Record<string, string> = {};
for (const [k, v] of Object.entries(semanticPairs)) {
  semanticColors[`${k}-container`] = v.bg;
  semanticColors[`on-${k}-container`] = v.fg;
}

const typeScale = (
  pxSize: number,
  pxLine: number,
  weight: string,
): [string, { lineHeight: string; fontWeight: string }] => [
  `${pxSize / 16}rem`,
  { lineHeight: `${pxLine / 16}rem`, fontWeight: weight },
];

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-blue': '#1E40AF',
        'soft-blue': '#DBEAFE',
        success: '#15803D',
        'on-success': '#FFFFFF',
        warning: '#B45309',
        'on-warning': '#FFFFFF',
        indigo: '#4338CA',
        'light-primary': '#00288E',
        'light-primary-container': '#1E40AF',
        'light-on-primary-container': '#FFFFFF',
        'light-surface': '#FBF8FF',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F4F2FC',
        'light-surface-container-high': '#E8E7F1',
        'light-on-surface': '#1A1B22',
        'light-on-surface-variant': '#444653',
        'light-outline': '#757684',
        'light-outline-variant': '#C4C5D5',
        'light-error': '#BA1A1A',
        'light-error-container': '#FFDAD6',
        'light-on-error-container': '#93000A',
        ...semanticColors,
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
      },
      fontFamily: {
        headline: ['var(--font-alata)', 'sans-serif'],
        title: ['var(--font-instrument-sans)', 'sans-serif'],
        body: ['var(--font-instrument-sans)', 'sans-serif'],
        label: ['var(--font-instrument-sans)', 'sans-serif'],
        mono: ['var(--font-source-code-pro)', 'monospace'],
      },
      fontSize: {
        'headline-lg': typeScale(28, 36, '400'),
        'headline-md': typeScale(22, 28, '400'),
        'title-lg': typeScale(18, 26, '600'),
        'title-md': typeScale(16, 24, '600'),
        'body-md': typeScale(14, 20, '400'),
        'label-lg': typeScale(14, 20, '600'),
        'label-md': typeScale(13, 18, '500'),
        'label-sm': typeScale(12, 16, '500'),
        'mono-sm': typeScale(12, 16, '500'),
      },
      transitionDuration: {
        'state-change': '150ms',
      },
      maxWidth: {
        content: '80rem',
      },
    },
  },
  plugins: [forms],
};

export default config;
