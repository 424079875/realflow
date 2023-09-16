import React, {AnchorHTMLAttributes, useEffect, useMemo} from "react";
import Button from "../../library/Button";
import {HiOutlineArrowTopRightOnSquare} from "react-icons/hi2";
import {useMediaQuery} from "usehooks-ts";
import {useAppDispatch} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import {getAddressAvatar, getAddressSpceAvatar} from "@/utils/getAvatar";
import classNames from "classnames";
interface IUserButton extends AnchorHTMLAttributes<HTMLButtonElement> {
  address: string;
  displayName: string;
  external?: boolean;
  avatar?: string;
  defaultButton?: boolean;
}
const UserButton = (props: IUserButton) => {
  const dispatch = useAppDispatch();
  const {
    avatar,
    displayName,
    address,
    external = false,
    className = "",
    defaultButton = false,
    onClick,
  } = props;
  const matches = useMediaQuery("(min-width: 544px)");
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick && onClick(e);
  };
  useEffect(() => {
    if (address) {
      dispatch(setProfileItem({avatar: getAddressSpceAvatar(address)}));
    }
  }, [address, dispatch]);
  const avatarUrl = useMemo(() => {
    return avatar ? avatar : getAddressAvatar(address);
  }, [avatar, address]);
  return (
    <Button
      buttonType={defaultButton ? "defaut" : matches ? "defaut" : "circle"}
      className={className}
      onClick={handleClick}
    >
      <div className="flex justify-center items-center gap-2">
        <img className="w-[18px] h-[18px] rounded-full" src={avatarUrl} alt="" />
        <span
          className={classNames(" sm:block text-sm pb-[2px]", defaultButton ? "block" : "hidden")}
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
