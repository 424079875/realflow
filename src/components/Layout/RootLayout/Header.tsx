import {HiBars3BottomLeft} from "react-icons/hi2";
import ConnectButton from "../../Button/ConnectButton";
import LanguageButton from "../../LanguageButton";
import classNames from "classnames";
import "./style.css";
import {LogoWhite} from "@/utils/constants/assets";
import {Link, useMatch} from "react-router-dom";
import {useAppSelector} from "@/store/hook";
import {useTranslation} from "react-i18next";
interface IHeader {
  changeAside: () => void;
}
const Header = ({changeAside}: IHeader) => {
  const {t} = useTranslation();
  const isPc = useAppSelector((state) => state.common.isPc);
  const pageNavList = [
    {
      label: "common.release",
      path: "/create",
    },
    {
      label: "common.investment",
      path: "/explore",
    },
    {
      label: "common.transaction",
      path: "/trade",
    },
    {
      label: "common.document",
      path: "#",
    },
  ];
  return (
    <header
      className={classNames(
        "w-full lg:h-[66px] max-lg:h-[54px] fixed z-[10001]   top-0 right-0 text-text-color ",
        isPc ? "px-12 bg-gradient-to-r from-[#020766] to-[#040ECC]" : "bg-white px-5",
      )}
    >
      <div className="w-full h-full flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a href="/" className="text-lg font-bold flex lg:text-white" style={{letterSpacing: 2}}>
            <img className="w-[32px] mr-2" src={LogoWhite} alt="" />
            <span>RealFlow</span>
          </a>
        </div>
        <div className=""></div>
        <div
          className={classNames(
            "flex items-center justify-around font-bold gap-16",
            isPc ? "" : "hidden",
          )}
        >
          {pageNavList.map((item, index) => (
            <Link to={`${item.path}`} key={`${item.path}-${index}-link`}>
              <span
                className={classNames(
                  "text-sm lg:text-base lg:text-white lg:hover:text-[#DBA740]",
                  useMatch(item.path) ? "!text-[#DBA740]" : "",
                )}
              >
                {t(item.label)}
              </span>
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4 lg:gap-12">
          <ConnectButton />
          <LanguageButton />
          {!isPc && (
            <HiBars3BottomLeft size={24} className="block lg:hidden" onClick={changeAside} />
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
