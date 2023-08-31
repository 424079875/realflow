import {useTranslation} from "react-i18next";
import {HiOutlineExclamationTriangle} from "react-icons/hi2";

const HomeTips = () => {
  const {t} = useTranslation();
  return (
    <div className="relative flex gap-4 mx-auto px-2 py-2 sm:py-4  rounded-lg max-w-screen-md border overflow-hidden">
      <div className="absolute left-0 top-0 w-16 flex h-full  items-center justify-center bg-hover-bg text-text-color">
        <HiOutlineExclamationTriangle size={20} />
      </div>
      <div className="text-xs sm:text-sm pl-16">{t("home.tips")}</div>
    </div>
  );
};

export default HomeTips;
