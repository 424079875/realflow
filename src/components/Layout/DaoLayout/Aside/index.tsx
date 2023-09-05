import {useMemo} from "react";
import {HiOutlineCash, HiOutlineCog, HiOutlineGlobeAlt, HiOutlineNewspaper} from "react-icons/hi";
import {useParams} from "react-router-dom";
import LinkItem from "./LinkItem";
const Aside = () => {
  const params = useParams();
  const asideList = useMemo(() => {
    return [
      {
        icon: <HiOutlineGlobeAlt size={20} />,
        name: "Overview",
        path: `/${params.id}`,
      },
      {
        icon: <HiOutlineNewspaper size={20} />,
        name: "Proposals",
        path: `/${params.id}/proposals`,
      },
      {
        icon: <HiOutlineCash size={20} />,
        name: "Treasury",
        path: `/${params.id}/treasury`,
      },
      {
        icon: <HiOutlineCog size={20} />,
        name: "Settings",
        path: `/${params.id}/settings`,
      },
    ];
  }, [params]);
  return (
    <div className="lg:visible fixed w-[240px] z-[21] border-r left-[72px] top-0 bottom-0 bg-global-bg invisible">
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
