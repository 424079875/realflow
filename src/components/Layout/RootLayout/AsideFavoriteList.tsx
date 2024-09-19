import {useAppSelector} from "@/store/hook";
import {Link} from "react-router-dom";
import {IoAddOutline} from "react-icons/io5";
const AsideFavoriteList = () => {
  const followList = useAppSelector((state) => state.common.followList);
  return (
    <div className="w-full flex flex-col items-center gap-6 pt-6">
      {followList.map((item, index) => (
        <>
          <Link key={item.id} to={`/${item.id}`}>
            <img
              key={item.id}
              className="w-[46px] h-[46px] rounded-full overflow-hidden"
              src={item.metadata?.avatar}
              alt=""
            />
          </Link>
          {index == followList.length - 1 && <div className="w-[30px] h-1 border-t"></div>}
        </>
      ))}
      <Link to="/create">
        <div className="w-[46px] h-[46px] flex items-center justify-center rounded-full overflow-hidden border">
          <IoAddOutline size={20} />
        </div>
      </Link>
    </div>
  );
};

export default AsideFavoriteList;
