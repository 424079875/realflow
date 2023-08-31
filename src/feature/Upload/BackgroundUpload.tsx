import {AnchorHTMLAttributes} from "react";
import UploadBox from "./index";
import classNames from "classnames";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
interface IBackgroundUpload extends AnchorHTMLAttributes<HTMLDivElement> {}
const BackgroundUpload = (props: IBackgroundUpload) => {
  const dispatch = useAppDispatch();
  const {className = ""} = props;
  const background = useAppSelector((state) => state.create.profile.background);
  const uploadSuccess = (url: string) => {
    dispatch(setProfileItem({background: url}));
  };
  return (
    <div className={classNames(className, "h-[100px]")}>
      <UploadBox imageUrl={background} onSuccess={uploadSuccess} />
    </div>
  );
};

export default BackgroundUpload;
