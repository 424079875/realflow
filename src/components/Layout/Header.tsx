import {HiBars3BottomLeft} from "react-icons/hi2";
import {useMediaQuery} from "usehooks-ts";
import {useMemo} from "react";
import ConnectButton from "../ConnectButton";
import ThemeToggle from "../ThemeToggle";
import LanguageButton from "../LanguageButton";

interface IHeader {
  showAside: boolean;
  changeAside: () => void;
}
const Header = ({showAside, changeAside}: IHeader) => {
  const matches = useMediaQuery("(min-width: 1012px)");
  console.log("matches", matches);
  const showThemeToggle = useMemo(() => {
    if (showAside && !matches) {
      return false;
    }
    return true;
  }, [matches, showAside]);
  return (
    <header className="w-full h-[72px] flex text-text-color justify-between items-center border-b border-border-color px-4">
      <div className="flex items-center gap-6">
        <HiBars3BottomLeft size={20} className="block lg:hidden" onClick={changeAside} />
        <a href="/" className=" text-xl" style={{letterSpacing: 2}}>
          snappoll
        </a>
      </div>
      <div className="flex items-center gap-2">
        <ConnectButton />
        <LanguageButton />
        {showThemeToggle && <ThemeToggle />}
      </div>
    </header>
  );
};

export default Header;
