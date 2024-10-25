import useTheme from "@/Hook/common/useTheme";
import Button from "@/components/library/Button";
import {Arrow, ArrowDark} from "@/utils/constants/assets";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import {useAccount} from "wagmi";

const Started2 = () => {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const {theme} = useTheme();
  const arrow = useMemo(() => {
    return theme === "dark" ? ArrowDark : Arrow;
  }, [theme]);

  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const navgite = useNavigate();
  const toCreate = () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    navgite("/create");
  };
  const openPage = (path: string) => {
    navigate(path);
  };
  return (
    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 mt-10 sm:mt-16">
      <Button
        className="w-32 h-14 border-transparent dark:!border-white bg-white dark:bg-transparent md:hover:!bg-primary-color md:hover:!border-none rounded-2xl text-base"
        onClick={() => openPage("/explore")}
      >
        {t("home.explore")}
      </Button>
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
        <img src={arrow} className=" rotate-90 sm:rotate-0" />
        <div className=" flex-shrink-0 text-base">{t("home.start")}</div>
        <img className=" -rotate-90 sm:rotate-180" src={arrow} />
      </div>
      <Button
        className="w-32 h-14 border-transparent dark:!border-white shadow-orange-50 bg-white dark:bg-transparent md:hover:!bg-primary-color md:hover:!border-none rounded-2xl text-base"
        onClick={toCreate}
      >
        {" "}
        {t("home.create")}
      </Button>
    </div>
  );
};

export default Started2;
