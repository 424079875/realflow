import {Link} from "react-router-dom";
import {useMemo} from "react";
import Avatar from "../library/Avatar";
import {IExplore} from "@/type/explore";
import "./style.css";
import Button from "../library/Button";
export interface IDaoCardAndFun extends IExplore {
  onFavorite: (id: string) => void;
}
const DaoCard2 = (props: IDaoCardAndFun) => {
  const {id, metadata, proposals, onFavorite} = props;
  console.log("proposals", proposals);
  console.log("proposals", proposals.length);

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
        <span className="text-xs">149K成员</span>
        <Button
          className="!h-[30px] min-w-[75px] border bg-transparent text-xs"
          onClick={() => {
            onFavorite(id);
          }}
        >
          加入
        </Button>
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
