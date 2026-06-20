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
    },
  },
  plugins: [],
};
