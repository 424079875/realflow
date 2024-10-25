import {uploadIPFS} from "@/utils/upload-ipfs";
import Upload from "../../components/library/Upload";
import {CreateUpload, CreateUploadDark} from "@/utils/constants/assets";
import Loading from "../../components/library/Loading";
import {useMemo, useState} from "react";
import useTheme from "@/Hook/common/useTheme";
import {Message} from "@/utils/toast";
import {useTranslation} from "react-i18next";
interface IUploadBox {
  imageUrl: string;
  prevent?: boolean;
  onSuccess?: (url: string) => void;
}
const UploadBox = (props: IUploadBox) => {
  const {t} = useTranslation();
  const {imageUrl, onSuccess, prevent = false} = props;
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const {theme} = useTheme();
  const createUpload = useMemo(() => {
    return theme === "dark" ? CreateUploadDark : CreateUpload;
  }, [theme]);
  const onUpload = async (file: File | FileList) => {
    const _file = file as File;
    if (_file.size > 512000) {
      return Message.error(t("common.uploadLimit"));
    }
    setIsLoading(true);
    const res = await uploadIPFS(_file);
    onSuccess && onSuccess(res);
    setIsLoading(false);
  };
  return (
    <div className={`relative w-full h-full group cursor-pointer overflow-hidden `}>
      <Upload handleUpload={onUpload} prevent={prevent} loading={isLoading}>
        {imageUrl ? (
          <img
            src={imageUrl}
            className={`w-full h-full object-cover ${!prevent && "group-hover:opacity-80"}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <img src={createUpload} className="w-9 h-9 text-white" />
          </div>
        )}
      </Upload>
      {isLoading && (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Loading />
        </span>
      )}
    </div>
  );
};

export default UploadBox;
