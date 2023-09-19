import axios from "axios";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getMetadataInfo = async (metadataUrl: string): Promise<any> => {
  try {
    const {data} = await axios.get(metadataUrl);
    return data;
  } catch (err) {
    return {};
  }
};

export default getMetadataInfo;
