import {ResultItem} from "@/type/dao/token";
import axios from "axios";
const testnetBaseUrl = import.meta.env.VITE_SCAN_TESTNET_BASE_URL;
const mainnetBaseUrl = import.meta.env.VITE_SCAN_BASE_URL;
const env = import.meta.env.VITE_ENV;
const getTokenList = async (contract: string): Promise<ResultItem[]> => {
  return [];
  const baseUrl = env === "dev" ? testnetBaseUrl : mainnetBaseUrl;
  const res = await axios
    .get(`${baseUrl}?module=account&action=tokenlist&address=${contract}`)
    .catch((err) => console.log(err));
  return res?.data?.result;
};

export default getTokenList;
