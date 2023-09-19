import {useTranslation} from "react-i18next";
import {HiOutlineExclamationTriangle} from "react-icons/hi2";

const HomeTips2 = () => {
  const {t} = useTranslation();
  return (
    <div className="flex gap-4 mx-auto px-1 py-1 mt-6 rounded-md items-center max-w-screen-md border overflow-hidden bg-tips-bg-color text-tips-text-color shadow-homeTipShow">
      <div className="w-8 h-8 flex-shrink-0 flex rounded-sm   items-center justify-center bg-tips-icon-color">
        <HiOutlineExclamationTriangle size={20} />
      </div>
      <div className="text-xs sm:text-sm pr-4">{t("home.tips")}</div>
    </div>
  );
};

export default HomeTips2;
