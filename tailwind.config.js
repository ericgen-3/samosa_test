/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', // Deep forest green
        input: 'var(--color-input)', // Elevated cream
        ring: 'var(--color-ring)', // Deep forest green
        background: 'var(--color-background)', // Cream base
        foreground: 'var(--color-foreground)', // Charcoal
        primary: {
          DEFAULT: 'var(--color-primary)', // Deep forest green
          foreground: 'var(--color-primary-foreground)', // White
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // Light sage green
          foreground: 'var(--color-secondary-foreground)', // Charcoal
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // Warm orange
          foreground: 'var(--color-accent-foreground)', // White
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // Clean red
          foreground: 'var(--color-destructive-foreground)', // White
        },
        success: {
          DEFAULT: 'var(--color-success)', // Fresh green
          foreground: 'var(--color-success-foreground)', // White
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // Amber
          foreground: 'var(--color-warning-foreground)', // Charcoal
        },
        error: {
          DEFAULT: 'var(--color-error)', // Clean red
          foreground: 'var(--color-error-foreground)', // White
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // Elevated cream
          foreground: 'var(--color-muted-foreground)', // Medium gray
        },
        card: {
          DEFAULT: 'var(--color-card)', // Elevated cream
          foreground: 'var(--color-card-foreground)', // Charcoal
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // Elevated cream
          foreground: 'var(--color-popover-foreground)', // Charcoal
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['Courier New', 'Courier', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],      // 12px - Labels, filters
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],  // 14px - Body text, buttons
        'base': ['1rem', { lineHeight: '1.5rem' }],     // 16px - Body text, product titles
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],  // 18px - Price, product titles
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px - H3, product titles
        '2xl': ['1.375rem', { lineHeight: '2rem' }],    // 22px - H2
        '3xl': ['1.75rem', { lineHeight: '2.25rem' }],  // 28px - H1
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],   // 36px - Large headings
      },
      boxShadow: {
        'warm-sm': 'var(--shadow-sm)',
        'warm-md': 'var(--shadow-md)',
        'warm-lg': 'var(--shadow-lg)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '200ms',
        'slow': '300ms',
        'liquid': '800ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'liquid': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      minHeight: {
        'screen-header': 'calc(100vh - 80px)',
      },
      zIndex: {
        '100': '100',
        '150': '150',
        '200': '200',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}