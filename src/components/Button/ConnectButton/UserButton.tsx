import React, {AnchorHTMLAttributes} from "react";
import Button from "../../library/Button";
import {HiOutlineArrowTopRightOnSquare} from "react-icons/hi2";
import classNames from "classnames";
import {IoWallet} from "react-icons/io5";
interface IUserButton extends AnchorHTMLAttributes<HTMLButtonElement> {
  address: string;
  displayName: string;
  external?: boolean;
  avatar?: string;
  defaultButton?: boolean;
}
const UserButton = (props: IUserButton) => {
  // const dispatch = useAppDispatch();
  const {displayName, external = false, className = "", defaultButton = false, onClick} = props;
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick && onClick(e);
  };
  // useEffect(() => {
  //   if (address) {
  //     dispatch(setProfileItem({avatar: getAddressSpceAvatar(address)}));
  //   }
  // }, [address, dispatch]);
  return (
    <Button className={className} onClick={handleClick}>
      <div className="flex justify-center items-center gap-2">
        {/* <img className="w-[18px] h-[18px] rounded-full" src={avatarUrl} alt="" /> */}
        <IoWallet size={24} />
        <span
          className={classNames(" sm:block text-sm font-bold", defaultButton ? "block" : "hidden")}
        >
          {displayName}
        </span>
        {external && (
          <span className="pb-[2px]">
            <HiOutlineArrowTopRightOnSquare />
          </span>
        )}
      </div>
    </Button>
  );
};

export default UserButton;
