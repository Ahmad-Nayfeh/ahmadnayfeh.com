import type { Config } from "tailwindcss"
import dsPreset from "./app/ds/preset.cjs"

/**
 * Colours, radii, type styles, motion and breakpoints (600 / 840 / 1200) come from the design system
 * preset (names starting with "ds-"). Only what the system does not cover is added here.
 */
const config: Config = {
  presets: [dsPreset as unknown as Partial<Config>],
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./content/**/*.{md,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--ds-font-family-ui)"],
        mono: ["var(--ds-font-family-mono)"],
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "var(--ds-text-primary)",
            "--tw-prose-headings": "var(--ds-text-primary)",
            "--tw-prose-lead": "var(--ds-text-secondary)",
            "--tw-prose-links": "var(--ds-text-link)",
            "--tw-prose-bold": "var(--ds-text-primary)",
            "--tw-prose-quotes": "var(--ds-text-primary)",
            "--tw-prose-quote-borders": "var(--ds-border-default)",
            "--tw-prose-code": "var(--ds-text-primary)",
            "--tw-prose-pre-code": "var(--ds-text-primary)",
            "--tw-prose-pre-bg": "var(--ds-bg-surface)",
            "--tw-prose-captions": "var(--ds-text-secondary)",
            "--tw-prose-hr": "var(--ds-border-subtle)",
            "--tw-prose-th-borders": "var(--ds-border-subtle)",
            "--tw-prose-td-borders": "var(--ds-border-subtle)",
            "--tw-prose-bullets": "var(--ds-text-tertiary)",
            "--tw-prose-counters": "var(--ds-text-tertiary)",
            "code::before": { content: "none" },
            "code::after": { content: "none" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}

export default config
