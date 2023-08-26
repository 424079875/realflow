import TitleBox from "../TitleBox";
import {useTranslation} from "react-i18next";
import {IoLogoDiscord} from "react-icons/io5";
import {BsGithub, BsTwitter} from "react-icons/bs";
const Join = () => {
  const {t} = useTranslation();
  return (
    <TitleBox title={t("home.join")}>
      <>
        <a href="#">
          <BsTwitter className="text-[#606060] cursor-pointer" size={28} />
        </a>
        <a href="#">
          <IoLogoDiscord className="text-[#606060] cursor-pointer" size={28} />
        </a>
        <a href="#">
          <BsGithub className="text-[#606060] cursor-pointer" size={28} />
        </a>
      </>
    </TitleBox>
  );
};

export default Join;
