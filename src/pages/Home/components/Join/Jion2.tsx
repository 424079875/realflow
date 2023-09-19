import {useTranslation} from "react-i18next";
import {BsTwitter} from "react-icons/bs";
import {RiTwitterXFill} from "react-icons/ri";
import {TbBrandGithubFilled} from "react-icons/tb";
const Join2 = () => {
  const {t} = useTranslation();
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 text-text-color">
      <span className=" text-sm">{t("home.join")}</span>
      <div className="flex items-center gap-6">
        <a href="#" className=" bg-text-color block rounded-full p-1">
          <BsTwitter className="text-global-bg cursor-pointer" size={16} />
        </a>
        <a href="#" className=" bg-text-color block rounded-full p-1">
          <RiTwitterXFill className="text-global-bg cursor-pointer" size={16} />
        </a>
        <a href="#" className=" bg-text-color block rounded-full p-1">
          <TbBrandGithubFilled className="text-global-bg cursor-pointer" size={16} />
        </a>
      </div>
    </div>
  );
};

export default Join2;
