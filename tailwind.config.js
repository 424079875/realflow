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
      padding: {
        "px-16px": "16px",
      },
      fontSize: {
        44: ["44px", "1.1em"],
      },
      width: {
        modal: "438px",
      },
      maxWidth: {
        modal: "438px",
      },
      colors: {
        "global-bg": "var(--bg-color)",
        "text-color": "var(--link-color)",
        "secourd-text-color": "var(--text-color)",
        mask: "rgba(0,0,0,.4)",
        "hover-bg": "var(--hover-bg)",
        "border-color": "var(--border-color)",
        error: "#ef4444",
        favorite: "var(--text-color)",
        heading: "var(--heading-color)",
        "media-color": "var(--media-color)",
      },
      borderColor: {
        "border-link": "var(--link-color)",
        "border-color": "var(--border-color)",
        "bg-color": "var(--bg-color)",
        "border-error": "#ef4444",
      },
      animation: {
        loading: "spin 0.7s linear infinite",
      },
    },
  },
  plugins: [],
};
