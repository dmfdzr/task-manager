/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#7F77DD",
          light: "#EEEDFE",
          dark: "#3C3489",
          text: "#534AB7",
        },
        accent: "#D85A30",
        success: {
          DEFAULT: "#1D9E75",
          light: "#E1F5EE",
          text: "#0F6E56",
        },
        warning: {
          DEFAULT: "#BA7517",
          light: "#FAEEDA",
          text: "#854F0B",
        },
        danger: {
          DEFAULT: "#E24B4A",
          light: "#FCEBEB",
          text: "#A32D2D",
        },
        info: {
          DEFAULT: "#185FA5",
          light: "#E6F1FB",
        },
        neutral: "#888780",
      },
      boxShadow: {
        soft: "0 14px 40px rgba(31, 32, 41, 0.08)",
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
