import {AnchorHTMLAttributes} from "react";
import classNames from "classnames";
import UploadBox from "./index";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
interface IAvatarUpload extends AnchorHTMLAttributes<HTMLDivElement> {}
const AvatarUpload = (props: IAvatarUpload) => {
  const dispatch = useAppDispatch();
  const {className = ""} = props;
  const avatar = useAppSelector((state) => state.create.profile.avatar);
  const uploadSuccess = (url: string) => {
    dispatch(setProfileItem({avatar: url}));
  };
  return (
    <div
      className={classNames(
        className,
        "w-[88px] h-[88px] border-[4px] rounded-lg overflow-hidden border-bg-color shadow-sm",
      )}
    >
      <UploadBox imageUrl={avatar} onSuccess={uploadSuccess} />
    </div>
  );
};

export default AvatarUpload;
