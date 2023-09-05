import {Link} from "react-router-dom";
import AvatarAddress from "../AvatarAddress";
import formateDate from "@/utils/formate/formateDate";
import Button from "../library/Button";
import {HiOutlineCheck, HiOutlineMinusSm, HiOutlineX} from "react-icons/hi";

interface IProposalsItem {
  id: string;
  title: string;
  avatar: string;
  address: string;
  time: string;
  isShowButton?: boolean;
}
const ProposalsItem = (props: IProposalsItem) => {
  const {id, title, time, address, avatar, isShowButton = false} = props;
  return (
    <div className="border-b mx-6 py-3 flex">
      <div className="flex-auto">
        <Link to={`/${id}`} className="block max-w-fit text-lg font-semibold">
          {title}
        </Link>
        <div className="flex items-center">
          <AvatarAddress avatar={avatar} address={address} rounded />
          <span className="text-base pt-1 mx-1"> · </span>
          <span className="text-base pt-1">{formateDate(time)}</span>
        </div>
      </div>
      {isShowButton && (
        <div className="hidden md:flex items-center flex-shrink-0 gap-2">
          <Button buttonType="circle" className=" border-green-500 !w-[38px] !h-[38px]">
            <span className=" flex items-center justify-center text-green-500">
              <HiOutlineCheck size={20} />
            </span>
          </Button>
          <Button buttonType="circle" className=" border-red-500 !w-[38px] !h-[38px]">
            <span className=" flex items-center justify-center text-red-500">
              <HiOutlineX size={20} />
            </span>
          </Button>
          <Button buttonType="circle" className=" border-gray-500 !w-[38px] !h-[38px]">
            <span className=" flex items-center justify-center text-gray-500">
              <HiOutlineMinusSm size={20} />
            </span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProposalsItem;
