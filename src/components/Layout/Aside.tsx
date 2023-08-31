import classNames from "classnames";
import "./style.css";
import {Logo} from "@/utils/constants/assets";
import AsideFavoriteList from "./AsideFavoriteList";
const Aside = ({showAside}: {showAside: boolean}) => {
  return (
    <aside
      className={classNames(
        "w-0 fixed top-0 left-0 bottom-0 text-center overflow-hidden lg:w-[72px] width_transtion",
        showAside ? "w-[72px]" : "",
      )}
    >
      <div className="w-full h-full border-r border-border-color">
        <a href="/" className="inline-flex w-full h-[72px] justify-center items-center">
          <img className="w-[32px] h-[32px]" src={Logo} alt="" />
        </a>
        <AsideFavoriteList />
      </div>
    </aside>
  );
};

export default Aside;
