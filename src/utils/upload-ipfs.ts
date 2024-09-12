import axios from "axios";
interface IUploadIPFS {
  Hash: string;
  PinSize: number;
  Timestamp: string;
}
const reqUrl = import.meta.env.VITE_PINATA_URL;
export const uploadIPFS: (file: File) => Promise<string> = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  // formData.append("stream-channels", "true");
  // formData.append("pin", "false");
  // formData.append("wrap-with-directory", "false");
  // formData.append("progress", "false");
  try {
    const res = await axios.post<IUploadIPFS>(
      "https://test-ipfs-content.hermodbridge.lat/api/v0/add?stream-channels=true&pin=true&wrap-with-directory=false&progress=false",
      formData,
      {
        headers: {
          "Content-Type": `multipart/form-data;`,
          // pinata_api_key: key,
          // pinata_secret_api_key: secretKey,
        },
      },
    );
    // console.log(res.data);
    return `${reqUrl}${res.data.Hash}`;
  } catch (error) {
    //console.log(error);
    return "";
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const uploadJSONToIPFS = async (obj: any) => {
  try {
    // 创建一个可读流
    const blob = new Blob([JSON.stringify(obj)], {type: "application/json"});
    // 创建表单数据
    const form = new FormData();
    form.append("file", blob, "data.json");

    const res = await axios.post<IUploadIPFS>(
      "https://test-ipfs-content.hermodbridge.lat/api/v0/add?pin=true",
      form,
      {
        headers: {
          "Content-type": "multipart/form-data",
          // pinata_api_key: key,
          // pinata_secret_api_key: secretKey,
        },
      },
    );
    // console.log(res.data);
    return `${reqUrl}${res.data.Hash}`;
  } catch (error) {
    //console.log(error);
    return "";
  }
};
