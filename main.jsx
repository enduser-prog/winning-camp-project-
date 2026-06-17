/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f0f9f0",
          100: "#dcf0dc",
          200: "#bbe3bb",
          300: "#8ecc8e",
          400: "#5aad5a",
          500: "#3a9a3a",
          600: "#2a7a2a",   // primary
          700: "#226022",
          800: "#1c4d1c",
          900: "#153f15",
        },
        surface: {
          DEFAULT: "#f8f8f6",
          card:    "#ffffff",
        },
        ink: {
          DEFAULT: "#111827",
          muted:   "#6b7280",
          faint:   "#d1d5db",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        body:    ['"Inter"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card:  "0 2px 12px rgba(0,0,0,0.07)",
        hover: "0 8px 28px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
