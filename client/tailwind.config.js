/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          light: "var(--color-primary-light)",
          dark: "var(--color-primary-dark)",
          text: "var(--color-primary-dark)",
          900: "var(--color-primary-900)",
        },
        accent: {
          DEFAULT: "#D85A30",
          light: "#FAEEDA",
        },
        success: {
          DEFAULT: "#1D9E75",
          light: "var(--color-success-light)",
          text: "var(--color-success-text)",
        },
        warning: {
          DEFAULT: "#BA7517",
          light: "var(--color-warning-light)",
          text: "var(--color-warning-text)",
        },
        danger: {
          DEFAULT: "#E24B4A",
          light: "var(--color-danger-light)",
          text: "var(--color-danger-text)",
        },
        info: {
          DEFAULT: "#185FA5",
          light: "var(--color-info-light)",
        },
        neutral: "var(--color-neutral)",
        border: "var(--color-border)",
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        text: {
          DEFAULT: "var(--color-text)",
          secondary: "var(--color-text-secondary)",
          disabled: "var(--color-text-disabled)",
        },
        hover: "var(--color-hover)",
        active: "var(--color-active)",
        skeleton: "var(--color-skeleton)",
        "skeleton-light": "var(--color-skeleton-light)",
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
      },
      boxShadow: {
        soft: "0 14px 40px rgba(31, 32, 41, 0.08)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        dialog: "var(--shadow-dialog)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.2s ease-out forwards",
        slideUp: "slideUp 0.3s ease-out forwards",
        scaleIn: "scaleIn 0.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};
