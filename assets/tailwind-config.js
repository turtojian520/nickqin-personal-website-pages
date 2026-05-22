// ---------------------------------------------------------------
// Tailwind CSS Configuration — Personal Website Generator
// ---------------------------------------------------------------
// This configuration is designed for React/Next.js personal
// portfolio sites with dark mode, custom design tokens, and
// production-ready animation utilities.
//
// Usage:
//   1. Copy this file into your project root as tailwind.config.js
//   2. Override the color palette by editing the colors.* tokens
//      to match one of the palettes in references/design-system.md
//   3. If using TypeScript, rename to tailwind.config.ts and add
//      `import type { Config } from "tailwindcss"` at the top
// ---------------------------------------------------------------

/** @type {import('tailwindcss').Config} */
module.exports = {
  // -----------------------------------------------------------
  // Content Paths — scan these for class usage at build time
  // -----------------------------------------------------------
  // Default paths cover Next.js (app/ and pages/ dirs) and Vite
  // React projects. Add additional paths if your project differs.
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./index.html",
  ],

  // -----------------------------------------------------------
  // Dark Mode — class-based strategy
  // -----------------------------------------------------------
  // Toggle by adding/removing "dark" class on <html>.
  // Persist the preference in localStorage and apply on load
  // via a small inline <script> in your root layout or <head>.
  darkMode: "class",

  // -----------------------------------------------------------
  // Theme Extensions
  // -----------------------------------------------------------
  // Colors default to "Obsidian" (Tech/Modern — Dark) palette.
  // Swap the color tokens below to switch to "Paper" (Minimal)
  // or "Nordic" (Warm/Personal). See references/design-system.md
  // for the full token tables.
  theme: {
    extend: {
      // ---- Color Palette (Obsidian / Tech-Modern Dark) ----
      colors: {
        primary: {
          DEFAULT: "#6366F1", // Indigo 500
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81",
        },
        accent: {
          DEFAULT: "#22D3EE", // Cyan 400
          50: "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
          700: "#0E7490",
          800: "#155E75",
          900: "#164E63",
        },
        surface: {
          DEFAULT: "#1E293B", // Slate 800
          light: "#F8FAFC",
          dark: "#0F172A",
        },
      },

      // ---- Extended Grays (used for text-muted, borders, etc.) ----
      textColor: {
        muted: {
          DEFAULT: "#94A3B8", // Slate 400 (for dark backgrounds)
        },
      },
      borderColor: {
        muted: {
          DEFAULT: "#334155", // Slate 700
        },
      },

      // ---- Typography ----
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        heading: [
          "Space Grotesk",
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },

      // ---- Typography Scale (from design-system.md) ----
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],       // 12px — tags, badges
        sm: ["0.875rem", { lineHeight: "1.25rem" }],    // 14px — secondary text
        base: ["1rem", { lineHeight: "1.5rem" }],       // 16px — body
        lg: ["1.125rem", { lineHeight: "1.75rem" }],    // 18px — large body
        xl: ["1.25rem", { lineHeight: "1.75rem" }],     // 20px — subtitles
        "2xl": ["1.5rem", { lineHeight: "2rem" }],      // 24px — card titles
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }], // 30px — section headings
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],   // 36px — hero subtitle
        "5xl": ["3rem", { lineHeight: "1" }],           // 48px — hero name
        "6xl": ["3.75rem", { lineHeight: "1" }],        // 60px — large hero
        "7xl": ["4.5rem", { lineHeight: "1" }],         // 72px — xl hero
      },

      // ---- Spacing Scale ----
      spacing: {
        18: "4.5rem",
        "section-compact": "2rem",   // 32px
        "section": "3rem",           // 48px
        "section-generous": "4rem",  // 64px
        "hero": "5rem",              // 80px
        "page": "6rem",              // 96px
      },

      // ---- Border Radius ----
      borderRadius: {
        sm: "4px",    // Inputs, tags
        md: "6px",    // Buttons
        lg: "8px",    // Cards
        xl: "12px",   // Large cards, modals
        "2xl": "16px",// Hero sections
      },

      // ---- Box Shadows ----
      boxShadow: {
        "card": "0 1px 2px rgba(0,0,0,0.05)",
        "card-hover": "0 4px 6px rgba(0,0,0,0.07)",
        "card-lg": "0 10px 15px rgba(0,0,0,0.1)",
        "card-xl": "0 20px 25px rgba(0,0,0,0.15)",
        "float": "0 25px 50px rgba(0,0,0,0.25)",
      },

      // ---- Animations & Keyframes ----
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          "0%": { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out both",
        "fade-in-left": "fade-in-left 0.5s ease-out both",
        "fade-in-right": "fade-in-right 0.5s ease-out both",
        "scale-in": "scale-in 0.3s ease-out both",
        "slide-up": "slide-up 0.5s ease-out both",
        shimmer: "shimmer 2s linear infinite",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "float-y": "float-y 3s ease-in-out infinite",
      },

      // ---- Transition Timing ----
      transitionDuration: {
        fast: "150ms",   // Hover states, focus
        DEFAULT: "200ms",// Standard transitions
        slow: "300ms",   // Page transitions, reveals
      },
      transitionTimingFunction: {
        "ease-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "ease-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
        "ease-spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },

      // ---- Z-Index Scale ----
      zIndex: {
        behind: "-1",
        base: "0",
        raised: "10",
        dropdown: "20",
        sticky: "30",
        overlay: "40",
        modal: "50",
        toast: "60",
        tooltip: "70",
      },
    },
  },

  // -----------------------------------------------------------
  // Plugins
  // -----------------------------------------------------------
  // Add plugins as needed. Common ones for portfolio sites:
  // - @tailwindcss/typography (for blog/article content)
  // - @tailwindcss/forms (for contact forms)
  // - tailwindcss-animate (convenient animation utilities)
  // - @tailwindcss/line-clamp (built-in as of v3.3+)
  plugins: [],
};

// ---------------------------------------------------------------
// Quick-Reference — How to Override the Color Palette
// ---------------------------------------------------------------
//
// To switch to "Paper" (Minimal/Clean — Light):
//   colors.primary.DEFAULT       = "#171717" (Neutral 900)
//   colors.accent.DEFAULT        = "#F97316" (Orange 500)
//   colors.surface.DEFAULT       = "#F5F5F5" (Neutral 100)
//   colors.surface.dark          = "#FFFFFF"
//   textColor.muted.DEFAULT      = "#737373" (Neutral 500)
//   borderColor.muted.DEFAULT    = "#E5E5E5" (Neutral 200)
//
// To switch to "Nordic" (Warm/Personal):
//   colors.primary.DEFAULT       = "#44403C" (Warm Gray 700)
//   colors.accent.DEFAULT        = "#D97706" (Amber 600)
//   colors.surface.DEFAULT       = "#FFFFFF"
//   colors.surface.dark          = "#FFFBEB" (Amber 50)
//   textColor.muted.DEFAULT      = "#78716C" (Warm Gray 500)
//   borderColor.muted.DEFAULT    = "#D6D3D1" (Warm Gray 300)
//
// Full token tables are in references/design-system.md
// ---------------------------------------------------------------
