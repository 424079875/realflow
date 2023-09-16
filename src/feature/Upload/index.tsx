import {uploadIPFS} from "@/utils/upload-ipfs";
import Upload from "../../components/library/Upload";
import {HiOutlinePencil} from "react-icons/hi";
import Loading from "../../components/library/Loading";
import {useState} from "react";
import classNames from "classnames";
interface IUploadBox {
  imageUrl: string;
  prevent?: boolean;
  onSuccess?: (url: string) => void;
}
const UploadBox = (props: IUploadBox) => {
  const {imageUrl, onSuccess, prevent = false} = props;
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const onUpload = async (file: File | FileList) => {
    //console.log(file);
    setIsLoading(true);
    const res = await uploadIPFS(file as File);
    //console.log(res);
    onSuccess && onSuccess(res);
    setIsLoading(false);
  };
  return (
    <div className={`relative w-full h-full bg-border-color group cursor-pointer overflow-hidden`}>
      <Upload handleUpload={onUpload} prevent={prevent} loading={isLoading}>
        {imageUrl && (
          <img
            src={imageUrl}
            className={`w-full h-full object-cover ${!prevent && "group-hover:opacity-80"}`}
          />
        )}
      </Upload>
      {isLoading ? (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Loading />
        </span>
      ) : (
        <span
          className={classNames(
            "hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-text-color",
            !prevent && "group-hover:block",
          )}
        >
          <HiOutlinePencil size={20} />
        </span>
      )}
    </div>
  );
};

export default UploadBox;
