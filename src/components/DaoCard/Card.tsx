import {Link} from "react-router-dom";
import CountStatistics from "../CountStatistics";
import Favorite from "./Favorite";
import {useMemo} from "react";
import Avatar from "../library/Avatar";
import {IExplore} from "@/type/explore";
import useTheme from "@/Hook/common/useTheme";
import {CardBg1, CardBg1Dark, CardBg2, CardBg2Dark} from "@/utils/constants/assets";
import "./style.css";
export interface IDaoCardAndFun extends IExplore {
  onFavorite?: (id: string) => void;
}
const DaoCard2 = (props: IDaoCardAndFun) => {
  const {id, isFavorite, metadata, proposals, votes, onFavorite} = props;
  const {theme} = useTheme();
  console.log("proposals", proposals);
  console.log("proposals", proposals.length);
  const backgroun1 = useMemo(() => {
    return theme === "dark" ? CardBg1Dark : CardBg1;
  }, [theme]);
  const backgroun2 = useMemo(() => {
    return theme === "dark" ? CardBg2Dark : CardBg2;
  }, [theme]);
  const url = useMemo(() => {
    return `/${id}`;
  }, [id]);
  const handleFavorite = () => {
    //console.log("id", id);
    onFavorite && onFavorite(id);
  };
  return (
    <Link
      to={url}
      className="flex w-full relative flex-col justify-between p-6 border rounded-[30px] min-h-[240px] group overflow-hidden shadow-cardShow"
    >
      <div>
        <h3 className="name truncate pt-3 pb-1 w-11/12">{metadata.name}</h3>
        {/* <h5 className="line-clamp-2">{metadata.about}</h5> */}
        <h5 className="truncate min-h-[24px] ">{metadata.about}</h5>
      </div>
      <div className="flex justify-between items-start">
        <Avatar
          width={52}
          height={52}
          image={metadata.avatar}
          className="filter rounded-[10px] overflow-hidden"
        />
      </div>

      <CountStatistics className="text-sm font-medium" proposals={proposals.length} votes={votes} />
      {/* bg-1 */}
      <img
        src={backgroun1}
        className=" absolute -bottom-6 -right-6 w-[120px] group-hover:w-[130px] transition-[width] duration-500"
        alt=""
      />
      {/* bg-2 */}
      <img
        src={backgroun2}
        className=" absolute -bottom-6 -right-6 w-[160px] group-hover:w-[170px] transition-[width] duration-300"
        alt=""
      />
      {/* favorite */}
      <Favorite
        className=" absolute top-[20px] right-[22px]"
        isFavorite={isFavorite}
        onClick={handleFavorite}
      />
    </Link>
  );
};

export default DaoCard2;
