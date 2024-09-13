import {chainInfo} from "../constants/global";

const env = import.meta.env.VITE_ENV;
const fetchEnvChainId = () => {
  return env === "prod" ? chainInfo["20201022"].chainId : chainInfo["20240727"].chainId;
};

export default fetchEnvChainId;
