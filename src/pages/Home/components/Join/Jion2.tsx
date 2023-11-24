import {useTranslation} from "react-i18next";
import {RiTwitterXFill} from "react-icons/ri";
import {FaTelegramPlane} from "react-icons/fa";

const Join2 = () => {
  const {t} = useTranslation();
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 text-text-color">
      <span className=" text-sm">{t("home.join")}</span>
      <div className="flex items-center gap-6">
        <a href="https://twitter.com/Snapoll_DAO" className=" bg-text-color block rounded-full p-1">
          <RiTwitterXFill className="text-global-bg cursor-pointer" size={16} />
        </a>
        <a href="https://t.me/Snapoll_Community" className=" bg-text-color block rounded-full p-1">
          <FaTelegramPlane className="text-global-bg cursor-pointer" size={16} />
        </a>
      </div>
    </div>
  );
};

export default Join2;
