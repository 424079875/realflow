import {Link} from "react-router-dom";
import CountStatistics from "../CountStatistics";
import Favorite from "./Favorite";
import {useMemo} from "react";
import {IDaoCard} from "@/type/store/daoCard";
import Avatar from "../library/Avatar";

export interface IDaoCardAndFun extends IDaoCard {
  onFavorite?: (id: number) => void;
}
const DaoCard = (props: IDaoCardAndFun) => {
  const {id, avatar, isFavorite, daoAbout, daoName, proposals, votes, onFavorite} = props;
  const url = useMemo(() => {
    return `/${id}`;
  }, [id]);
  const handleFavorite = () => {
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
          <Avatar image={avatar} className="rounded-sm overflow-hidden" />
          <Favorite
            className=" hidden group-hover:block"
            isFavorite={isFavorite}
            onClick={handleFavorite}
          />
        </div>
        <h3 className="name truncate pt-3 pb-1">{daoName}</h3>
        <h5 className="about line-clamp-2">{daoAbout}</h5>
      </div>
      <CountStatistics className="text-sm font-medium" proposals={proposals} votes={votes} />
    </Link>
  );
};

export default DaoCard;
