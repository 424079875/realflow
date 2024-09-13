import {ContractCallContext, ContractCallResults, Multicall} from "ethereum-multicall";
import {getEthersProvider} from "../ethersProvider";
import {GovernorAbi} from "@/utils/constants/assets";
import {chainInfo} from "@/utils/constants/global";
const env = import.meta.env.VITE_ENV;
export const multicallStatus = async (proposalsIdList: string[], govAddress: string) => {
  const chain = env === "prod" ? chainInfo["20201022"] : chainInfo["20240727"];
  const provider = getEthersProvider();
  const multicall = new Multicall({
    ethersProvider: provider,
    multicallCustomContractAddress: chain.multicall,
    tryAggregate: true,
  });
  const contractCall: ContractCallContext = {
    reference: govAddress,
    contractAddress: govAddress,
    abi: GovernorAbi,
    calls: [],
  };
  proposalsIdList.map((item) => {
    contractCall.calls.push({
      reference: item,
      methodName: "state",
      methodParameters: [item],
    });
  });

  const results: ContractCallResults = await multicall.call([contractCall]);
  console.log("results", results);
  if (results) {
    const simpleResults = results.results[govAddress].callsReturnContext.map((item) => {
      return item.returnValues[0];
    });
    console.log("simpleResults", simpleResults);
    return simpleResults;
  }
  return [];
};

export default multicallStatus;
