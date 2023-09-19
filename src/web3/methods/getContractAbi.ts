import fetchEnvScan from "@/utils/method/fetchEnvScan";
import axios from "axios";
const getContractAbi = async (contract: string) => {
  const baseUrl = fetchEnvScan();
  const res = await axios
    .get(`${baseUrl}?module=contract&action=getabi&address=${contract}`)
    .catch((err) => console.log(err));
  return res?.data.result;
};

export default getContractAbi;
