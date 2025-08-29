import AvatarUpload from "@/feature/Upload/AvatarUpload";
import classNames from "classnames";
import {AnchorHTMLAttributes} from "react";
interface IAvatarAndBackground extends AnchorHTMLAttributes<HTMLDivElement> {
  background?: string;
  avatar: string;
  bannerHeight?: string;
  avatarBotton?: string;
  preventBg?: boolean;
  preventAvatar?: boolean;
  onAvatarSuccess?: (url: string) => void;
  onBackgroundSuccess?: (url: string) => void;
}
const AvatartAndBackground = (props: IAvatarAndBackground) => {
  const {avatar, className = "", preventAvatar, onAvatarSuccess} = props;
  const handleAvatarSuccess = (url: string) => {
    onAvatarSuccess && onAvatarSuccess(url);
  };

  return (
    <div className={classNames(className)}>
      {/* <BackgroundUpload
        bannerHegith={bannerHeight}
        prevent={preventBg}
        image={background}
        onSuccess={handleBgSuccess}
      /> */}
      <AvatarUpload prevent={preventAvatar} image={avatar} onSuccess={handleAvatarSuccess} />
    </div>
  );
};

export default AvatartAndBackground;
