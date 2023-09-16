import {useAppSelector} from "@/store/hook";
import {Link} from "react-router-dom";

const AsideFavoriteList = () => {
  const favorites = useAppSelector((state) => state.favorite.list);
  return (
    <div className="w-full flex flex-col items-center gap-4 pt-4">
      {favorites.map((item) => (
        <Link key={item.id} to={`/${item.id}`}>
          <img
            key={item.id}
            className="w-8 h-8 rounded-[6px] overflow-hidden"
            src={item.avatar}
            alt=""
          />
        </Link>
      ))}
    </div>
  );
};

export default AsideFavoriteList;
