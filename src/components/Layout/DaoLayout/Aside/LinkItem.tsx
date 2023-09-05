import classNames from "classnames";
import {ReactNode, useMemo} from "react";
import {Link, useLocation} from "react-router-dom";
interface ILinkItem {
  icon: ReactNode;
  name: string;
  path: string;
}
const LinkItem = (props: ILinkItem) => {
  const {pathname} = useLocation();
  const {icon, name, path} = props;
  const isActive = useMemo(() => {
    return pathname === path;
  }, [pathname, path]);
  return (
    <Link
      to={path}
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
