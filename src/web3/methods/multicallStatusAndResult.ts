import {ContractCallContext, ContractCallResults, Multicall} from "ethereum-multicall";
import {getEthersProvider} from "../ethersProvider";
import {GovernorAbi} from "@/utils/constants/assets";
import {chainInfo} from "@/utils/constants/global";

type IGovUser = {proposalId: string; userAddress: string}[];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type multicallResult = {state: any; getReceipt: any};
const env = import.meta.env.VITE_ENV;
export const multicallStatusAndResult = async (addressList: IGovUser, govAddress: string) => {
  const chain = env === "prod" ? chainInfo["20201022"] : chainInfo["20240727"];
  const provider = getEthersProvider();
  const multicall = new Multicall({
    ethersProvider: provider,
    multicallCustomContractAddress: chain.multicall,
    tryAggregate: true,
  });
  console.log("1");
  const contractCall: ContractCallContext = {
    reference: govAddress,
    contractAddress: govAddress,
    abi: GovernorAbi,
    calls: [],
  };
  addressList?.map((item) => {
    {
      item.userAddress &&
        contractCall.calls.push({
          reference: `${item.proposalId}`,
          methodName: "getReceipt",
          methodParameters: [item.proposalId, item.userAddress],
        });
    }
    contractCall.calls.push({
      reference: `${item.proposalId}`,
      methodName: "state",
      methodParameters: [item.proposalId],
    });
  });
  console.log("3", contractCall);
  if (contractCall.calls.length === 0) return [];
  const results: ContractCallResults = await multicall.call([contractCall]);
  console.log("results", results);
  const list: multicallResult[] = [];
  if (results) {
    const simpleResults = results.results[govAddress].callsReturnContext;

    addressList.map((address) => {
      const currentResults = simpleResults.filter((item) => item.reference === address.proposalId);
      const obj = {
        state: currentResults.find((item) => item.methodName === "state")?.returnValues[0],
        getReceipt: currentResults.find((item) => item.methodName === "getReceipt")
          ?.returnValues[0],
      };
      list.push(obj);
    });
    console.log("list", list);

    return list;
  }
  return [];
};
