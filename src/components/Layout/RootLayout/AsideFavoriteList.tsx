import {useAppSelector, useAppDispatch} from "@/store/hook";
import {Link} from "react-router-dom";
import {IoAddOutline} from "react-icons/io5";
import Button from "@/components/library/Button";
import {BiTimeFive} from "react-icons/bi";
import Avatar from "@/components/library/Avatar";
import {setAside} from "@/store/module/common";
import {LuList} from "react-icons/lu";
import {useAccount} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {useNavigate} from "react-router-dom";
const AsideFavoriteList = () => {
  const dispatch = useAppDispatch();
  const followList = useAppSelector((state) => state.common.followList);
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const navgite = useNavigate();
  const toCreate = () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    dispatch(setAside(false));
    navgite("/create");
  };

  return (
    <div
      className="w-full flex flex-col flex-1 items-center gap-6 py-6 overflow-y-scroll"
      key={"follow-list"}
    >
      <Link to="/explore" onClick={() => dispatch(setAside(false))}>
        <LuList className="md:hover:text-primary-color" size={32} />
      </Link>

      <Link to="/timeline" onClick={() => dispatch(setAside(false))}>
        <Button className="!w-[46px] !h-[46px] !p-0 bg-transparent flex items-center justify-center rounded-full overflow-hidden border dark:border-[#E2E2E3]">
          <BiTimeFive size={24} />
        </Button>
      </Link>
      {followList.map((item) => (
        <div key={`${item.id}-link`}>
          <Link to={`/${item.id}`} onClick={() => dispatch(setAside(false))}>
            <Avatar
              width={46}
              height={46}
              image={item.metadata?.avatar}
              className="filter !rounded-full overflow-hidden !shadow-none"
            />
          </Link>
        </div>
      ))}
      {followList.length > 0 && <div className="w-[30px] h-1 border-t dark:border-[#E2E2E3]"></div>}
      <div>
        <Button
          onClick={toCreate}
          className="!w-[46px] !h-[46px] !p-0 bg-transparent flex items-center justify-center rounded-full overflow-hidden border dark:border-[#E2E2E3]"
        >
          <IoAddOutline size={24} />
        </Button>
      </div>
    </div>
  );
};

export default AsideFavoriteList;
