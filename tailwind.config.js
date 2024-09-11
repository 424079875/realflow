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
      boxShadow: {
        cardShow: "0px 2px 16px 0px rgba(119,139,255,0.06)",
        homeTipShow: "0px 4px 10px 0px rgba(0, 0, 0, 0.10)",
      },
      colors: {
        themeColor: "#FFA82E",
        "primary-color": "var(--primary-color)",
        "global-bg": "var(--bg-color)",
        "nav-bg": "var(--nav-color)",
        "text-color": "var(--link-color)",
        "secourd-text-color": "var(--text-color)",
        mask: "rgba(0,0,0,.4)",
        "hover-bg": "var(--hover-bg)",
        "border-color": "var(--border-color)",
        error: "#ef4444",
        favorite: "var(--text-color)",
        heading: "var(--heading-color)",
        "media-color": "var(--media-color)",
        "tips-bg-color": "var(--tips-color)",
        "tips-icon-color": "var(--tips-icon-color)",
        "tips-text-color": "#FF6161",
        "btn-disabled-color": "var(--btn-disabled-color)",
      },
      borderColor: {
        "border-link": "var(--link-color)",
        "border-color": "var(--border-color)",
        "bg-color": "var(--bg-color)",
        "text-color": "var(--text-color)",
        "border-error": "#ef4444",
      },
      animation: {
        loading: "spin 0.7s linear infinite",
      },
    },
  },
  plugins: [],
};
