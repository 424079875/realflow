import {ContractCallContext, ContractCallResults, Multicall} from "ethereum-multicall";
import {getEthersProvider} from "../ethersProvider";
import {GovernorAbi} from "@/utils/constants/assets";
import {chainInfo} from "@/utils/constants/global";

type IGovUser = {proposalId: string; userAddress: string; contractAddress: string}[];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type multicallResult = {state: any; getReceipt: any};
export const multicallStatusAndResult = async (addressList: IGovUser) => {
  const provider = getEthersProvider();
  const multicall = new Multicall({
    ethersProvider: provider,
    multicallCustomContractAddress: chainInfo.multicall,
    tryAggregate: true,
  });
  console.log("1");
  const contractCall: ContractCallContext = {
    reference: "",
    contractAddress: "",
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
    contractCall.reference = item.contractAddress;
    contractCall.contractAddress = item.contractAddress;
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
    addressList.map((address) => {
      const simpleResults = results.results[address.contractAddress].callsReturnContext;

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
