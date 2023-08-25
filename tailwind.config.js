/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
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
