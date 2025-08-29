// import {useMediaQuery} from "usehooks-ts";
// import ThemeToggle from "../../ThemeToggle";
import classNames from "classnames";
import "./style.css";
import {LogoWhite} from "@/utils/constants/assets";
import {Link} from "react-router-dom";
import Join2 from "@/pages/Home/components/Join/Jion2";
import {useAppSelector} from "@/store/hook";
import {useTranslation} from "react-i18next";
const Footer = () => {
  const {t} = useTranslation();
  const isPc = useAppSelector((state) => state.common.isPc);
  const pageNavList = [
    {
      label: "common.about",
      path: "/",
    },
    {
      label: "common.document",
      path: "/",
    },
    {
      label: "common.privacyPolicy",
      path: "/",
    },
  ];
  return (
    <footer
      className={classNames(
        "w-full",
        isPc
          ? "h-[108px] bg-gradient-to-r from-[#020766] to-[#040ECC] text-text-color px-6"
          : "h-[204px] bg-black px-5 py-8",
      )}
    >
      <div className="lg:w-[1200px] h-full flex justify-between lg:items-center m-auto max-lg:flex-col max-lg:justify-start">
        <div className="flex max-lg:flex-col">
          <div className="flex items-center gap-6 mr-20">
            <a href="/" className="text-lg font-bold text-white flex" style={{letterSpacing: 2}}>
              <img className="w-[32px] mr-2" src={LogoWhite} alt="" />
              RealFlow
            </a>
          </div>
          <div className="flex items-center lg:justify-center lg:gap-16 max-lg:gap-5 max-lg:pt-9 max-lg:pb-6">
            {pageNavList.map((item, index) => (
              <div key={`${item.path}-${index}-link`}>
                <Link to={item.path}>
                  <span className="text-base font-bold text-white hover:text-[#DBA740]">
                    {t(item.label)}
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-12">
          <Join2 />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
