import axios from "axios";
interface IUploadIPFS {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}
export const uploadIPFS: (file: File) => Promise<string> = async (file: File) => {
  const key = import.meta.env.VITE_PINATA_API_KEY;
  const secretKey = import.meta.env.VITE_PINATA_API_SECRET;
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
    console.log(res.data);
    return `https://ipfs.io/ipfs/${res.data.IpfsHash}`;
  } catch (error) {
    console.log(error);
    return "";
  }
};
