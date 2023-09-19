"use client";
import React, {PropsWithChildren, useRef} from "react";
interface IUpload {
  multiple?: boolean;
  loading?: boolean;
  max?: number;
  acceptType?: string;
  prevent?: boolean;
  handleUpload: (file: File | FileList) => void;
}
const Upload = (props: PropsWithChildren<IUpload>) => {
  const {
    acceptType = "image/png, image/jpeg, image/gif",
    multiple = false,
    loading = false,
    prevent = false,
    max = 5,
    handleUpload,
    children,
  } = props;
  const uploadRef = useRef<HTMLInputElement | null>(null);
  const openUpload = () => {
    if (prevent) return;
    if (loading) return;
    if (uploadRef.current) {
      uploadRef.current.value = "";
      uploadRef.current.click();
    }
  };
  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    //console.log(e.target.files);
    const files = e.target.files;
    if (files && files.length > 0) {
      if (multiple) {
        return handleUpload && handleUpload(files);
      }
      const file = files[0];
      return handleUpload && handleUpload(file);
    }
  };
  return (
    <div className="w-full h-full relative cursor-pointer" onClick={openUpload}>
      <input
        multiple={multiple}
        max={multiple ? max : undefined}
        ref={uploadRef}
        id="file-upload"
        name="file-upload"
        type="file"
        accept={acceptType}
        className="sr-only"
        onChange={uploadFile}
      />
      <>{children}</>
    </div>
  );
};

export default Upload;
