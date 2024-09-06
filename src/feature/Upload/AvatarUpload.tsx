import {AnchorHTMLAttributes} from "react";
import classNames from "classnames";
import UploadBox from "./index";
interface IAvatarUpload extends AnchorHTMLAttributes<HTMLDivElement> {
  image: string;
  prevent?: boolean;
  onSuccess?: (url: string) => void;
}
const AvatarUpload = (props: IAvatarUpload) => {
  const {className = "", image, prevent = false, onSuccess} = props;
  // const dispatch = useAppDispatch();
  // const avatar = useAppSelector((state) => state.create.profile.avatar);
  // const uploadSuccess = (url: string) => {
  //   dispatch(setProfileItem({avatar: url}));
  // };
  return (
    <div
      className={classNames(
        className,
        "w-[72px] h-[72px] border-[1px] rounded-lg overflow-hidden border-white bg-white dark:bg-transparent shadow-sm",
      )}
    >
      <UploadBox prevent={prevent} imageUrl={image} onSuccess={onSuccess} />
    </div>
  );
};

export default AvatarUpload;
