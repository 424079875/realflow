import {ThemeContext} from "@/components/Provides/ThemeProvide";
import {useContext} from "react";

const useTheme = () => {
  const context = useContext(ThemeContext);
  return context;
};

export default useTheme;
