import {useMemo, useState, useEffect} from "react";
import {HiOutlineCash, HiOutlineCog, HiOutlineGlobeAlt} from "react-icons/hi";
import {useParams} from "react-router-dom";
import LinkItem from "./LinkItem";
import classNames from "classnames";
import {IExplore} from "@/type/explore";
import useOverview from "@/pages/Dao/hook/useOverview";
import Avatar from "@/components/library/Avatar";
import {formatNumber} from "@/utils/formate/formateNumber";
import {getFollowCount} from "@/api";
import JoinBtn from "@/components/DaoCard/JoinBtn";
import {useTranslation} from "react-i18next";
import {RiTwitterXFill} from "react-icons/ri";
import {FaTelegram, FaDiscord} from "react-icons/fa";
import {RiGlobalLine} from "react-icons/ri";
import Button from "@/components/library/Button";
const Aside = () => {
  const {t} = useTranslation();
  const params = useParams();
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
        "md:bg-nav-bg rounded-xl overflow-hidden md:mt-5 md:w-[200px] md:max-h-max width_transtion md:shadow-cardShow md:mr-5",
        // showAside || isPc ? "w-[200px] h-[450px] width_transtion shadow-cardShow mr-5" : "w-0",
      )}
    >
      <div className="p-5 max-md:px-0 border-b max-md:flex items-center justify-between">
        <div className="flex items-center md:mb-4 flex-1">
          <Avatar
            width={46}
            height={46}
            image={daoInfo?.metadata?.avatar}
            className="!rounded-full overflow-hidden !shadow-none"
          />

          <div className="ml-3 overflow-hidden flex-1 w-1 max-md:mr-3">
            <p className="text-base font-medium truncate">{daoInfo?.metadata?.name}</p>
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
      <div className="md:py-6 flex md:flex-col overflow-auto">
        {asideList.map((item) => (
          <LinkItem key={item.path} {...item} />
        ))}
      </div>
      <div className="flex gap-2 px-4 pb-4 max-md:hidden">
        {daoInfo?.metadata?.website && (
          <Button
            buttonType="circle"
            onClick={() => open(daoInfo.metadata.website)}
            className="border-none float-none !w-6 !h-6 !bg-transparent md:hover:!text-primary-color"
          >
            <RiGlobalLine size={18} />
          </Button>
        )}
        {daoInfo?.metadata?.twitter && (
          <Button
            buttonType="circle"
            onClick={() => open(daoInfo.metadata.twitter)}
            className="border-none float-none !w-6 !h-6 !bg-transparent md:hover:!text-primary-color"
          >
            <RiTwitterXFill size={18} />
          </Button>
        )}
        {daoInfo?.metadata?.discord && (
          <Button
            buttonType="circle"
            onClick={() => open(daoInfo.metadata.discord)}
            className="border-none float-none !w-6 !h-6 !bg-transparent md:hover:!text-primary-color"
          >
            <FaDiscord size={18} />
          </Button>
        )}
        {daoInfo?.metadata?.telegram && (
          <Button
            buttonType="circle"
            onClick={() => open(daoInfo.metadata.telegram)}
            className="border-none float-none !w-6 !h-6 !bg-transparent md:hover:!text-primary-color"
          >
            <FaTelegram size={18} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default Aside;
