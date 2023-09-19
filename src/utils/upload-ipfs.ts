import axios from "axios";
interface IUploadIPFS {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}
const key = import.meta.env.VITE_PINATA_API_KEY;
const secretKey = import.meta.env.VITE_PINATA_API_SECRET;
export const uploadIPFS: (file: File) => Promise<string> = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const res = await axios.post<IUploadIPFS>(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      formData,
      {
        headers: {
          "Content-Type": `multipart/form-data;`,
          pinata_api_key: key,
          pinata_secret_api_key: secretKey,
        },
      },
    );
    //console.log(res.data);
    return `https://indigo-expensive-parrot-833.mypinata.cloud/ipfs/${res.data.IpfsHash}`;
  } catch (error) {
    //console.log(error);
    return "";
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const uploadJSONToIPFS = async (obj: any) => {
  try {
    const res = await axios.post<IUploadIPFS>(
      "https://api.pinata.cloud/pinning/pinJSONToIPFS",
      JSON.stringify(obj),
      {
        headers: {
          "Content-type": "application/json",
          pinata_api_key: key,
          pinata_secret_api_key: secretKey,
        },
      },
    );
    //console.log(res.data);
    return `https://indigo-expensive-parrot-833.mypinata.cloud/ipfs/${res.data.IpfsHash}`;
  } catch (error) {
    //console.log(error);
    return "";
  }
};
