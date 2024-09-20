import {useAppSelector} from "@/store/hook";
import {Link} from "react-router-dom";
import {IoAddOutline} from "react-icons/io5";
import Button from "@/components/library/Button";
import {BiTimeFive} from "react-icons/bi";
const AsideFavoriteList = () => {
  const followList = useAppSelector((state) => state.common.followList);
  return (
    <div className="w-full flex flex-col items-center gap-6 pt-6" key={"follow-list"}>
      <Link to="/timeline">
        <Button className="!w-[46px] !h-[46px] !p-0 bg-transparent flex items-center justify-center rounded-full overflow-hidden border">
          <BiTimeFive size={24} />
        </Button>
      </Link>

      {followList.map((item) => (
        <div key={`${item.id}-link`}>
          <Link to={`/${item.id}`}>
            <img
              className="w-[46px] h-[46px] rounded-full overflow-hidden"
              src={item.metadata?.avatar}
              alt=""
            />
          </Link>
        </div>
      ))}
      {followList.length > 0 && <div className="w-[30px] h-1 border-t"></div>}

      <Link to="/create">
        <Button className="!w-[46px] !h-[46px] !p-0 bg-transparent flex items-center justify-center rounded-full overflow-hidden border">
          <IoAddOutline size={24} />
        </Button>
      </Link>
    </div>
  );
};

export default AsideFavoriteList;
