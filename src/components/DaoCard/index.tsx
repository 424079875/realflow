import {Link} from "react-router-dom";
import CountStatistics from "../CountStatistics";
import Favorite from "./Favorite";
import {useMemo} from "react";
import Avatar from "../library/Avatar";
import {IExplore} from "@/type/explore";

export interface IDaoCardAndFun extends IExplore {
  onFavorite?: (id: string) => void;
}
const DaoCard = (props: IDaoCardAndFun) => {
  const {id, isFavorite, metadata, proposals, votes, onFavorite} = props;
  console.log("proposals", proposals);
  console.log("proposals", proposals.length);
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
      className="flex w-full flex-col justify-between p-6 border rounded-lg min-h-[240px] group"
    >
      <div>
        <div className="flex justify-between items-start">
          {/* <img
            className="avatar w-8 h-8 object-cover rounded-sm overflow-hidden"
            src={avatar}
            alt="dao avatar"
          /> */}
          <Avatar image={metadata.avatar} className="rounded-sm overflow-hidden" />
          <Favorite
            className=" hidden group-hover:block"
            isFavorite={isFavorite}
            onClick={handleFavorite}
          />
        </div>
        <h3 className="name truncate pt-3 pb-1">{metadata.name}</h3>
        <h5 className="about line-clamp-2">{metadata.about}</h5>
      </div>
      <CountStatistics className="text-sm font-medium" proposals={proposals.length} votes={votes} />
    </Link>
  );
};

export default DaoCard;
