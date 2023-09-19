import {chainInfo} from "../constants/global";

const env = import.meta.env.VITE_ENV;
const fetchEnvChainId = () => {
  return env === "prod" ? chainInfo["20201022"].chainId : chainInfo["123456"].chainId;
};

export default fetchEnvChainId;
