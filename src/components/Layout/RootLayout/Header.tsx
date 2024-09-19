import {HiBars3BottomLeft} from "react-icons/hi2";
import {useMediaQuery} from "usehooks-ts";
import {useMemo} from "react";
import ConnectButton from "../../Button/ConnectButton";
import ThemeToggle from "../../ThemeToggle";
import LanguageButton from "../../LanguageButton";
import classNames from "classnames";
import "./style.css";
interface IHeader {
  showAside: boolean;
  asidePadding: boolean;
  changeAside: () => void;
}
const Header = ({showAside, asidePadding, changeAside}: IHeader) => {
  const matches = useMediaQuery("(min-width: 1012px)");
  //console.log("matches", matches);
  const showThemeToggle = useMemo(() => {
    if (showAside && !matches) {
      return false;
    }
    return true;
  }, [matches, showAside]);
  return (
    <header
      className={classNames(
        "h-[60px] fixed z-[20]  bg-nav-bg top-0 right-0 text-text-color border-b border-border-color px-6 left_transtion",
        asidePadding ? "left-[72px]" : "left-0",
      )}
    >
      <div className="w-full h-full flex justify-between items-center">
        <div className="flex items-center gap-6">
          <HiBars3BottomLeft size={20} className="block lg:hidden" onClick={changeAside} />
          <a href="/explore" className=" text-xl" style={{letterSpacing: 2}}>
            snapoll
          </a>
        </div>
        <div className="flex items-center gap-2">
          <ConnectButton />
          <LanguageButton />
          {showThemeToggle && <ThemeToggle />}
        </div>
      </div>
    </header>
  );
};

export default Header;
