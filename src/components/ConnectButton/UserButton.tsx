import React, {AnchorHTMLAttributes, useMemo} from "react";
import Button from "../library/Button";
import {HiOutlineArrowTopRightOnSquare} from "react-icons/hi2";
import {useMediaQuery} from "usehooks-ts";
interface IUserButton extends AnchorHTMLAttributes<HTMLButtonElement> {
  address: string;
  displayName: string;
  external?: boolean;
  avatar?: string;
}
const UserButton = (props: IUserButton) => {
  const {avatar, displayName, address, external = false, className = "", onClick} = props;
  const matches = useMediaQuery("(min-width: 544px)");
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick && onClick(e);
  };
  const avatarUrl = useMemo(() => {
    return avatar ? avatar : `https://cdn.stamp.fyi/avatar/${address}?s=36`;
  }, [avatar, address]);
  return (
    <Button buttonType={matches ? "defaut" : "circle"} className={className} onClick={handleClick}>
      <div className="flex justify-center items-center gap-2">
        <img className="w-[18px] h-[18px] rounded-full" src={avatarUrl} alt="" />
        <span className="hidden sm:block text-sm pb-[2px]">{displayName}</span>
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
