import {useMemo} from "react";
import {HiOutlineCash, HiOutlineCog, HiOutlineGlobeAlt, HiOutlineNewspaper} from "react-icons/hi";
import {useParams} from "react-router-dom";
import LinkItem from "./LinkItem";
import {useAppSelector} from "@/store/hook";
import {useMediaQuery} from "usehooks-ts";
import classNames from "classnames";
const Aside = () => {
  const params = useParams();
  const showAside = useAppSelector((state) => state.common.showAside);
  const isPc = useMediaQuery("(min-width: 1012px)");
  const asideList = useMemo(() => {
    return [
      {
        icon: <HiOutlineGlobeAlt size={20} />,
        name: "dao.aside.overview",
        path: `/${params.id}`,
      },
      {
        icon: <HiOutlineNewspaper size={20} />,
        name: "dao.aside.proposals",
        path: `/${params.id}/proposals`,
      },
      {
        icon: <HiOutlineCash size={20} />,
        name: "dao.aside.treasury",
        path: `/${params.id}/treasury`,
      },
      {
        icon: <HiOutlineCog size={20} />,
        name: "dao.aside.settings",
        path: `/${params.id}/settings`,
      },
    ];
  }, [params]);
  return (
    <div
      className={classNames(
        "fixed z-[21] left-[72px] top-0 bottom-0 bg-global-bg overflow-hidden",
        showAside || isPc ? "w-[240px] border-r width_transtion" : "w-0",
      )}
    >
      <span className=" block h-[72px] border-b" />
      <div className="py-6">
        {asideList.map((item) => (
          <LinkItem key={item.path} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Aside;
