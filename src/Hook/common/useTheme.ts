import {useState, useEffect} from "react";
const localTheme = localStorage.theme ? localStorage.theme : "light";
export default function useTheme() {
  const [theme, setTheme] = useState(localTheme);
  const colorTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(colorTheme);
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme, colorTheme]);

  return [theme, setTheme];
}
