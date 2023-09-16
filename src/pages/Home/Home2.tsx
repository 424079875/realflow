import useTheme from "@/Hook/common/useTheme";
import {LeftBg, LeftBgDark, Logo, RightBg, RightBgDark} from "@/utils/constants/assets";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";
import HomeTips2 from "./components/Tips/Tips2";
import Started2 from "./components/Started/Started2";
import LearMore2 from "./components/LearMore/LeadrMore2";
import Join2 from "./components/Join/Jion2";

const Home2 = () => {
  const {t} = useTranslation();
  const {theme} = useTheme();
  const leftBg = useMemo(() => {
    return theme === "dark" ? LeftBgDark : LeftBg;
  }, [theme]);
  const rightBg = useMemo(() => {
    return theme === "dark" ? RightBgDark : RightBg;
  }, [theme]);
  return (
    <div className="w-full h-full relative">
      <div className=" relative z-10 max-w-screen-md mx-auto h-full flex flex-col justify-between items-center p-6">
        <div className="w-full flex flex-col items-center">
          <img src={Logo} className="w-[100px] h-[100px] sm:w-[150px] sm:h-[150px]" alt="" />
          <span className="block text-center mono text-[28px] sm:text-44 pt-9 sm:max-w-[660px] text-text-color">
            {t("home.title")}
          </span>
          <HomeTips2 />
          <Started2 />
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-6 pt-12">
          <LearMore2 />
          <span className="hidden sm:block">|</span>
          <Join2 />
        </div>
      </div>
      <img
        className="absolute left-0 top-0 bottom-0 h-full min-h-screen invisible sm:visible "
        src={leftBg}
        alt=""
      />
      <img className="absolute right-0 top-0 bottom-0  h-full min-h-screen " src={rightBg} alt="" />
    </div>
  );
};

export default Home2;
