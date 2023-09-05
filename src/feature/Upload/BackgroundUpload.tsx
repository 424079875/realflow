import {AnchorHTMLAttributes} from "react";
import UploadBox from "./index";
import classNames from "classnames";
interface IBackgroundUpload extends AnchorHTMLAttributes<HTMLDivElement> {
  image: string;
  bannerHegith?: string;
  prevent?: boolean;
  onSuccess: (url: string) => void;
}
const BackgroundUpload = (props: IBackgroundUpload) => {
  const {className = "", bannerHegith = "h-[100px]", image, prevent = false, onSuccess} = props;
  return (
    <div className={classNames(className, bannerHegith)}>
      <UploadBox imageUrl={image} onSuccess={onSuccess} prevent={prevent} />
    </div>
  );
};

export default BackgroundUpload;
