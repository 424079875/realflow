import {ReactNode, createContext, useEffect, useRef, useState} from "react";
type ITheme = "light" | "dark";
type setThemeType = (value: ITheme) => void;
interface IThemeContext {
  theme: ITheme;
  setTheme: setThemeType;
}
const localTheme: ITheme = localStorage.theme ? localStorage.theme : "light";
export const ThemeContext = createContext<IThemeContext>({theme: localTheme} as IThemeContext);

const ThemeProvide = ({children}: {children: ReactNode}) => {
  const themeRef = useRef<ITheme>(localTheme);
  const [theme, setTheme] = useState<ITheme>(localTheme);
  const colorTheme = theme === "dark" ? "light" : "dark";
  useEffect(() => {
    //console.log("theme", theme);
    const root = window.document.documentElement;
    root.classList.remove(colorTheme);
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme, colorTheme]);

  const changeTheme = (value: ITheme) => {
    //console.log("set theme");
    setTheme(value);
    themeRef.current = value;
  };

  const contextValue = {
    theme: themeRef.current,
    setTheme: changeTheme,
  };
  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};

export default ThemeProvide;
