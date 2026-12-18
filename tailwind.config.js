/** A theme color backed by the CSS variable --<name> (see index.css). */
const v = (name) => ({ opacityValue }) => {
  const n = Number(opacityValue);
  if (opacityValue === undefined || Number.isNaN(n) || n >= 1) return `var(--${name})`;
  // Opacity modifiers (`bg-x/30`) render as a solid mix into the page
  // background, so text contrast on tinted surfaces stays predictable.
  return `color-mix(in srgb, var(--${name}) ${Math.round(n * 100)}%, var(--c-bg))`;
};

/** A shade scale mapped onto one palette role. */
const scale = (name) => ({
  DEFAULT: v(name),
  50:  ({ opacityValue }) => v(name)({ opacityValue: 0.06 * (Number(opacityValue) || 1) }),
  100: ({ opacityValue }) => v(name)({ opacityValue: 0.12 * (Number(opacityValue) || 1) }),
  200: ({ opacityValue }) => v(name)({ opacityValue: 0.22 * (Number(opacityValue) || 1) }),
  300: v(name),
  400: v(name),
  500: v(name),
  600: v(`${name}-hover`),
  700: v(`${name}-hover`),
});

const mono  = ['"Fira Mono"', 'ui-monospace', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'];
const sans  = ['"Josefin Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'Arial', 'sans-serif'];

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './*.{ts,tsx}',
    './{components,pages,context,lib,data}/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: { sans, body: sans, mono: sans, heading: mono, display: mono },
      colors: {
        electric: scale('accent'),
        gold:     scale('cta'),
        amber:    scale('alert'),
        'tsa-blue': scale('accent'),
        brand: { green: v('p-rainette') },
        dark:  { bg: v('c-bg') },
        space: {
          950: v('space-950'),
          900: v('space-900'),
          800: v('space-800'),
          700: v('space-700'),
          600: v('space-600'),
          500: v('space-500'),
          400: v('space-500'),
          300: v('space-500'),
        },
        ink: {
          DEFAULT: v('c-text'),
          dim:     v('c-text-dim'),
          muted:   v('c-text-muted'),
          ghost:   v('c-text-ghost'),
        },
        white: v('p-smoke'),
        black: v('p-charcoal'),
      },
      borderWidth: { DEFAULT: '1px' },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      // Nothing on the site is see-through, so "shadows" are solid 1px
      // outlines: depth comes from the outline and the surface color.
      boxShadow: {
        sm:      'var(--shadow-card)',
        DEFAULT: 'var(--shadow-card)',
        md:      'var(--shadow-card)',
        lg:      'var(--shadow-card)',
        xl:      'var(--shadow-card-hover)',
        '2xl':   'var(--shadow-card-hover)',
        card:    'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        nav:     'var(--shadow-nav)',
        modal:   'var(--shadow-modal)',
        inner:   'none',
      },
      animation: {
        'fade-in':  'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn:  { '0%': { transform: 'translateY(6px)' }, '100%': { transform: 'translateY(0)' } },
        slideUp: { '0%': { transform: 'translateY(16px)' }, '100%': { transform: 'translateY(0)' } },
      },
    },
  },
  // Text never fades below its contrast ratio: `opacity-*` utilities resolve
  // to fully hidden (0) or fully shown (1). Color modifiers are unaffected.
  corePlugins: { opacity: false },
  plugins: [
    ({ matchUtilities, theme }) => matchUtilities(
      { opacity: (value) => ({ opacity: String(value) === '0' ? '0' : '1' }) },
      { values: theme('opacity') },
    ),
  ],
};
