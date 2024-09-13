import {IChain} from "@/type/common";
import axios from "axios";
const testnetBaseUrl = import.meta.env.VITE_SCAN_TESTNET_BASE_URL;
const mainnetBaseUrl = import.meta.env.VITE_SCAN_BASE_URL;

const getTokenInfo = async (contract: string, network: IChain) => {
  const baseUrl = network === 20240727 ? testnetBaseUrl : mainnetBaseUrl;
  const res = await axios
    .get(`${baseUrl}?module=token&action=getToken&contractaddress=${contract}`)
    .catch((err) => console.log(err));
  return res?.data?.result;
};

export default getTokenInfo;
