/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      sm: "544px",
      //@media (min-width: 544px) { ... }
      md: "768px",
      lg: "1012px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        "global-bg": "var(--bg-color)",
        "text-color": "var(--link-color)",
      },
      borderColor: {
        "border-link": "var(--link-color)",
        "border-color": "var(--border-color)",
      },
    },
  },
  plugins: [],
};
