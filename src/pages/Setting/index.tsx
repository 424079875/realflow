// import DaoCard from "@/components/DaoCard";
import {useAppDispatch} from "@/store/hook";
import {addFavorite, removeFavorite} from "@/store/module/favorite";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import useSettingData from "./hook/useSettingData";
import {IExplore} from "@/type/explore";
import Loading from "@/components/library/Loading";
import Empty from "@/components/Empty";
import DaoCard2 from "@/components/DaoCard/Card";

const Setting = () => {
  const dispatch = useAppDispatch();
  const {loading, isEmpty, list} = useSettingData();
  const [daoList, setDaoList] = useState<IExplore[]>([]);
  const {t} = useTranslation();
  useEffect(() => {
    if (!loading) {
      setDaoList(list);
    }
  }, [loading, list]);
  const onFavorite = (id: string) => {
    //console.log(id);
    const daoListTemp = JSON.parse(JSON.stringify(daoList)) as IExplore[];
    const favorite = daoListTemp.find((item) => item.id === id);
    if (favorite) {
      favorite.isFavorite = !favorite.isFavorite;
      setDaoList(daoListTemp);
      if (favorite.isFavorite) {
        return dispatch(addFavorite({id: favorite.id, avatar: favorite.metadata.avatar}));
      }
      dispatch(removeFavorite({id: favorite.id, avatar: favorite.metadata.avatar}));
    }
  };
  return (
    <div className="h-full felx-1 w-full overflow-hidden mr-0 ml xl:ml-[240px] xl:mr-[240px] border-r">
      <div className="px-6 mx-auto max-w-screen-md pt-9">
        <h2 className="mb-6 mono !text-[28px] leading-8">{t("setting.mySpaces")}</h2>
        {loading && <Loading className=" text-text-color" size={24} />}
        {isEmpty && <Empty tips="explore.notData" />}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-3">
          {!loading &&
            !isEmpty &&
            daoList.map((item) => <DaoCard2 key={item.id} {...item} onFavorite={onFavorite} />)}
        </div>
      </div>
    </div>
  );
};

export default Setting;
