import AvatarUpload from "@/feature/Upload/AvatarUpload";
import BackgroundUpload from "@/feature/Upload/BackgroundUpload";
import classNames from "classnames";
import {AnchorHTMLAttributes} from "react";
interface IAvatarAndBackground extends AnchorHTMLAttributes<HTMLDivElement> {
  background: string;
  avatar: string;
  bannerHeight?: string;
  avatarBotton?: string;
  preventBg?: boolean;
  preventAvatar?: boolean;
  onAvatarSuccess?: (url: string) => void;
  onBackgroundSuccess?: (url: string) => void;
}
const AvatartAndBackground = (props: IAvatarAndBackground) => {
  const {
    background,
    avatar,
    bannerHeight = "h-[100px]",
    avatarBotton = "-bottom-1/3",
    className = "",
    preventAvatar,
    preventBg,
    onAvatarSuccess,
    onBackgroundSuccess,
  } = props;
  const handleAvatarSuccess = (url: string) => {
    onAvatarSuccess && onAvatarSuccess(url);
  };
  const handleBgSuccess = (url: string) => {
    onBackgroundSuccess && onBackgroundSuccess(url);
  };
  return (
    <div className={classNames(bannerHeight, "relative w-full mb-[50px]", className)}>
      <BackgroundUpload
        bannerHegith={bannerHeight}
        prevent={preventBg}
        image={background}
        onSuccess={handleBgSuccess}
      />
      <AvatarUpload
        prevent={preventAvatar}
        className={`absolute left-6 ${avatarBotton}`}
        image={avatar}
        onSuccess={handleAvatarSuccess}
      />
    </div>
  );
};

export default AvatartAndBackground;
