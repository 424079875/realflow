// import DaoCard from "@/components/DaoCard";
import {useEffect, useState} from "react";
import useExploreData from "./hook/useExploreData";
import {IExplore} from "@/type/explore";
import Loading from "@/components/library/Loading";
import Empty from "../../components/Empty";
import {useAppSelector} from "@/store/hook";
import DaoCard2 from "@/components/DaoCard/Card";
import Input from "@/components/library/Input";
import {FiSearch} from "react-icons/fi";
import {getFollowCount} from "@/api";
import {useTranslation} from "react-i18next";
interface ICountItem {
  count: number;
  space: string;
}

const Explore = () => {
  const {t} = useTranslation();
  const {loading, isEmpty, list, getGraph} = useExploreData();
  const [daoList, setDaoList] = useState<IExplore[]>([]);
  const [countList, setCountList] = useState<ICountItem[]>([]);
  const followList = useAppSelector((state) => state.common.followList);

  useEffect(() => {
    if (!loading) {
      setDaoList(list);
      if (list.length > 0) {
        getFollowCount({
          spaces: list.map((item) => item.hash).join(","),
        }).then((res) => {
          if (res.data) {
            setCountList(res.data);
          }
        });
      }
    }
  }, [loading, list, followList]);
  const changeSearch = (e: React.FocusEvent<HTMLInputElement>) => {
    getGraph(e.target.value);
  };
  return (
    <div className="px-4 xl:pl-20 mx-auto max-w-screen-xl pt-5">
      {/* <h2 className="mt-3 mb-6 mono text-text-color !text-[28px]">{t("explore.explore")}</h2> */}
      <Input
        className="max-w-[350px] h-[52px] mb-6"
        prepend={<FiSearch className="ml-4" size={20} />}
        placeholder={t("common.search")}
        onChange={changeSearch}
      />
      {loading && <Loading className=" text-text-color" size={24} />}
      {isEmpty && <Empty tips="explore.notData" />}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-3">
        {!loading &&
          !isEmpty &&
          daoList.map((item) => (
            <DaoCard2
              key={item.id}
              {...item}
              count={countList.find((element) => element.space === item.hash)?.count}
            />
          ))}
      </div>
    </div>
  );
};

export default Explore;
