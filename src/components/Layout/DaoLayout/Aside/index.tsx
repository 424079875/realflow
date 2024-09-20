import {useMemo, useState, useEffect} from "react";
import {HiOutlineCash, HiOutlineCog, HiOutlineGlobeAlt} from "react-icons/hi";
import {useParams} from "react-router-dom";
import LinkItem from "./LinkItem";
import {useAppSelector} from "@/store/hook";
import {useMediaQuery} from "usehooks-ts";
import classNames from "classnames";
import {IExplore} from "@/type/explore";
import useOverview from "@/pages/Dao/hook/useOverview";
import Avatar from "@/components/library/Avatar";
import {formatNumber} from "@/utils/formate/formateNumber";
import {getFollowCount} from "@/api";
import JoinBtn from "@/components/DaoCard/JoinBtn";
import {useTranslation} from "react-i18next";

const Aside = () => {
  const {t} = useTranslation();
  const params = useParams();
  const showAside = useAppSelector((state) => state.common.showAside);
  const isPc = useMediaQuery("(min-width: 1012px)");
  const {overview, loading} = useOverview();
  const [daoInfo, setDaoInfo] = useState<IExplore>({} as IExplore);
  const [count, setCount] = useState<number>(0);
  useEffect(() => {
    if (!loading && overview) {
      //console.log("overview", overview);
      setDaoInfo(overview);
    }
  }, [loading, overview]);
  const asideList = useMemo(() => {
    return [
      {
        icon: <HiOutlineGlobeAlt size={20} />,
        name: "dao.aside.proposals",
        path: `/${params.id}`,
      },
      // {
      //   icon: <HiOutlineNewspaper size={20} />,
      //   name: "dao.aside.proposals",
      //   path: `/${params.id}/proposals`,
      // },
      {
        icon: <HiOutlineCash size={20} />,
        name: "dao.aside.treasury",
        path: `/${params.id}/treasury`,
      },
      {
        icon: <HiOutlineCash size={20} />,
        name: "dao.aside.member",
        path: `/${params.id}/member`,
      },
      {
        icon: <HiOutlineCog size={20} />,
        name: "dao.aside.settings",
        path: `/${params.id}/settings`,
      },
    ];
  }, [params]);
  useEffect(() => {
    if (overview.hash)
      getFollowCount({
        spaces: overview.hash,
      }).then((res) => {
        if (res.data) {
          setCount(res.data[0].count);
        }
      });
  }, [overview.hash]);
  return (
    <div
      className={classNames(
        "bg-nav-bg rounded-xl overflow-hidden mt-5 mr-5",
        showAside || isPc ? "w-[200px] h-[450px] width_transtion shadow-cardShow" : "w-0",
      )}
    >
      <div className="p-5 border-b">
        <div className="flex items-center mb-4">
          <Avatar
            width={46}
            height={46}
            image={daoInfo?.metadata?.avatar}
            className="!rounded-full overflow-hidden !shadow-none"
          />

          <div className="ml-3">
            <p className="text-base font-medium">{daoInfo?.metadata?.name}</p>
            <p className="text-xs font-normal">
              {formatNumber(count ?? 0, "symbol")} {t("dao.member")}
            </p>
          </div>
        </div>
        <JoinBtn hash={daoInfo?.hash ?? ""} avatar={daoInfo?.metadata?.avatar} />
        {/* <Button className="!h-[30px] min-w-[75px] border bg-transparent text-xs float-none">
          加入
        </Button> */}
      </div>
      <div className="py-6">
        {asideList.map((item) => (
          <LinkItem key={item.path} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Aside;
