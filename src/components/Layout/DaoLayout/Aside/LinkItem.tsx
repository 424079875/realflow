import {useAppDispatch} from "@/store/hook";
import {setAside} from "@/store/module/common";
import classNames from "classnames";
import {ReactNode, useMemo} from "react";
import {useTranslation} from "react-i18next";
import {Link, useLocation} from "react-router-dom";
import {useMediaQuery} from "usehooks-ts";
interface ILinkItem {
  icon: ReactNode;
  name: string;
  path: string;
}
const LinkItem = (props: ILinkItem) => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const {pathname} = useLocation();
  const {name, path} = props;
  const isPc = useMediaQuery("(min-width: 1012px)");
  const isActive = useMemo(() => {
    return pathname === path;
  }, [pathname, path]);
  const changeRouter = () => {
    !isPc && dispatch(setAside(false));
  };
  return (
    <Link
      to={path}
      onClick={changeRouter}
      className={classNames(
        "flex items-center md:py-3 max-md:pt-3 md:space-x-3 max-md:px-3 max-md:flex-col-reverse",
        isActive ? "font-medium" : "font-normal",
      )}
    >
      <span
        className={classNames(
          "trapezoid items-center max-md:-rotate-90 ",
          !isActive ? "!bg-transparent" : "",
        )}
      ></span>
      <span>{t(name)}</span>
    </Link>
  );
};

export default LinkItem;
