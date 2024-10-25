import useTheme from "@/Hook/common/useTheme";
import {useMemo} from "react";
import {IconType} from "react-icons";
import {HiOutlineMoon, HiOutlineSun} from "react-icons/hi2";
const ThemeToggle = () => {
  const {theme, setTheme} = useTheme();
  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  const ThemeIcon: IconType = useMemo(() => {
    return theme === "light" ? HiOutlineMoon : HiOutlineSun;
  }, [theme]);
  return (
    <button
      className=" inline-flex justify-center  bg-nav-bg  items-center rounded-lg border w-[36px] h-[36px] text-text-color flex-shrink-0 dark:border-white/20 md:hover:bg-primary-color md:hover:text-white"
      onClick={changeTheme}
    >
      <ThemeIcon size={14} />
    </button>
  );
};

export default ThemeToggle;
