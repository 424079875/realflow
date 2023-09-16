import {useAppDispatch} from "@/store/hook";
import {setAside} from "@/store/module/common";
import classNames from "classnames";
import {ReactNode, useMemo} from "react";
import {Link, useLocation} from "react-router-dom";
import {useMediaQuery} from "usehooks-ts";
interface ILinkItem {
  icon: ReactNode;
  name: string;
  path: string;
}
const LinkItem = (props: ILinkItem) => {
  const dispatch = useAppDispatch();
  const {pathname} = useLocation();
  const {icon, name, path} = props;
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
        "flex items-center px-6 py-2 space-x-2",
        isActive ? "text-text-color" : "text-secourd-text-color",
      )}
    >
      {icon}
      <span>{name}</span>
    </Link>
  );
};

export default LinkItem;
