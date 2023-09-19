import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setAside} from "@/store/module/common";
import classNames from "classnames";
import {useTranslation} from "react-i18next";
import {HiOutlineUserCircle, HiOutlineUsers} from "react-icons/hi";
import {Link, useLocation} from "react-router-dom";
import {useMediaQuery} from "usehooks-ts";

const Aside = () => {
  const dispatch = useAppDispatch();
  const showAside = useAppSelector((state) => state.common.showAside);
  const isPc = useMediaQuery("(min-width: 1012px)");

  const location = useLocation();
  const {t} = useTranslation();
  const changeRouter = () => {
    !isPc && dispatch(setAside(false));
  };
  return (
    <div
      className={classNames(
        " flex-shrink-0  fixed bottom-0 top-[72px] z-[22] bg-global-bg  overflow-hidden",
        showAside || isPc ? "w-[240px] p-6 border-r" : "w-0",
      )}
    >
      <Link
        to="/setting"
        onClick={changeRouter}
        className={classNames(
          "flex items-center gap-2 py-2.5 cursor-pointer text-secourd-text-color",
          location.pathname === "/setting" && "text-text-color",
        )}
      >
        <HiOutlineUserCircle size={20} />
        <span>{t("setting.aside.mySpaces")}</span>
      </Link>
      <Link
        to="/setting/contracts"
        onClick={changeRouter}
        className={classNames(
          "flex items-center gap-2 py-2.5 cursor-pointer text-secourd-text-color",
          location.pathname === "/setting/contracts" && "text-text-color",
        )}
      >
        <HiOutlineUsers size={20} />
        <span>{t("setting.aside.contracts")}</span>
      </Link>
    </div>
  );
};

export default Aside;
