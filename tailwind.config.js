/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030303",
        brand: {
          platinum: "#E2E8F0",
          silver: "#CBD5E1",
          grey: "#94A3B8",
          darkBg: "#030303",
        },
      },
      fontFamily: {
        sans: ["'Cairo'", "'Dubai'", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Cairo'", "'Dubai'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        arabic: ["'Cairo'", "'Dubai'", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(226, 232, 240, 0.35)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
    },
  },
  plugins: [],
};
