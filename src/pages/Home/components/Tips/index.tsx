import {useTranslation} from "react-i18next";
import {HiOutlineExclamationTriangle} from "react-icons/hi2";

const HomeTips = () => {
  const {t} = useTranslation();
  return (
    <div className="flex items-center gap-4 mx-auto  rounded-lg max-w-screen-md border">
      <span className="flex items-center justify-center bg-hover-bg w-16 px-2 py-4 text-text-color">
        <HiOutlineExclamationTriangle size={20} />
      </span>
      <span>{t("home.tips")}</span>
    </div>
  );
};

export default HomeTips;
