/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#16233D",
          light: "#1E3354",
          deep: "#0E1728",
        },
        parchment: {
          DEFAULT: "#EFE7D6",
          dark: "#E3D9C2",
          light: "#F7F2E7",
        },
        brass: {
          DEFAULT: "#C98A3B",
          dark: "#A66E28",
          light: "#E0A85C",
        },
        indus: {
          DEFAULT: "#3F8F86",
          dark: "#2E6C65",
          light: "#5FADA3",
        },
        rust: "#B4482E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(239,231,214,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(239,231,214,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
    },
  },
  plugins: [],
};
