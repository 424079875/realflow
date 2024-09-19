import {Link} from "react-router-dom";
import {useMemo} from "react";
import Avatar from "../library/Avatar";
import {IExplore} from "@/type/explore";
import "./style.css";
import {formatNumber} from "@/utils/formate/formateNumber";
import JoinBtn from "./JoinBtn";
import {useTranslation} from "react-i18next";
export interface IDaoCardAndFun extends IExplore {
  onFavorite: (id: string) => void;
  count?: number;
  hash: string;
}
const DaoCard2 = (props: IDaoCardAndFun) => {
  const {t} = useTranslation();
  const {id, metadata, count, hash} = props;
  const url = useMemo(() => {
    return `/${id}`;
  }, [id]);
  return (
    <Link
      to={url}
      className="flex w-full relative flex-col bg-nav-bg justify-between rounded-[12px] min-h-[156px] group overflow-hidden shadow-cardShow"
    >
      {/* <div>
        <h5 className="truncate min-h-[24px] ">{metadata.about}</h5>
      </div> */}
      <div className="flex justify-between items-center p-5 border-b">
        <Avatar
          width={46}
          height={46}
          image={metadata.avatar}
          className="filter !rounded-full overflow-hidden !shadow-none"
        />
        <h3 className="name truncate pl-3 flex-1">{metadata.name}</h3>
      </div>
      <div className="p-5 flex justify-between items-center">
        <span className="text-xs">
          {formatNumber(count ?? 0, "symbol")} {t("dao.member")}
        </span>
        <JoinBtn id={id} hash={hash} avatar={metadata.avatar} />
      </div>

      {/* <CountStatistics className="text-sm font-medium" proposals={proposals.length} votes={votes} /> */}
      {/* <img
        src={backgroun1}
        className=" absolute -bottom-6 -right-6 w-[120px] group-hover:w-[130px] transition-[width] duration-500"
        alt=""
      />
      <img
        src={backgroun2}
        className=" absolute -bottom-6 -right-6 w-[160px] group-hover:w-[170px] transition-[width] duration-300"
        alt=""
      /> */}
      {/* favorite */}
      {/* <Favorite
        className=" absolute top-[20px] right-[22px]"
        isFavorite={isFavorite}
        onClick={handleFavorite}
      /> */}
    </Link>
  );
};

export default DaoCard2;
