import Avatar from "../library/Avatar";
import formateAddress from "@/utils/formate/formateAddress";
import {PropsWithChildren} from "react";
import {HiOutlineExternalLink} from "react-icons/hi";
import {useNavigate} from "react-router-dom";
interface IAvatarAddress {
  avatar: string;
  address: string;
  rounded?: boolean;
  showIcon?: boolean;
  openUrl?: string;
  urlType?: "local" | "link";
}
const AvatarAddress = (props: PropsWithChildren<IAvatarAddress>) => {
  const navigate = useNavigate();
  const {
    avatar,
    address,
    rounded = false,
    showIcon = false,
    openUrl,
    urlType = "local",
    children,
  } = props;
  const onClick = () => {
    if (!openUrl) return;
    if (urlType === "link") {
      return window.open(openUrl);
    }
    navigate(openUrl);
  };
  return (
    <div className=" flex items-center gap-2 cursor-pointer" onClick={onClick}>
      <Avatar width={24} height={24} image={avatar} rounded={rounded} />
      <span className="block text-heading pt-1 text-base">{formateAddress(address)}</span>
      {children ? (
        children
      ) : (
        <>{showIcon && <HiOutlineExternalLink className="text-heading " size={20} />}</>
      )}
    </div>
  );
};

export default AvatarAddress;
