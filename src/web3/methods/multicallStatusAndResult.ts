import {ContractCallContext, ContractCallResults, Multicall} from "ethereum-multicall";
import {getEthersProvider} from "../ethersProvider";
import {GovernorAbi} from "@/utils/constants/assets";
import {chainInfo} from "@/utils/constants/global";

type IGovUser = {proposalId: string; userAddress: string; contractAddress: string}[];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type multicallResult = {state: any; getReceipt: any};
export const multicallStatusAndResult = async (
  addressList: IGovUser,
  getReceipt: boolean = true,
) => {
  const provider = getEthersProvider();
  const multicall = new Multicall({
    ethersProvider: provider,
    multicallCustomContractAddress: chainInfo.multicall,
    tryAggregate: true,
  });
  console.log("1");
  const contractCallList: ContractCallContext[] = [];

  addressList?.map((item) => {
    const contractCallItem: ContractCallContext = {
      reference: item.contractAddress,
      contractAddress: item.contractAddress,
      abi: GovernorAbi,
      calls: [],
    };
    {
      item.userAddress &&
        getReceipt &&
        contractCallItem.calls.push({
          reference: `${item.proposalId}`,
          methodName: "getReceipt",
          methodParameters: [item.proposalId, item.userAddress],
        });
    }
    contractCallItem.calls.push({
      reference: `${item.proposalId}`,
      methodName: "state",
      methodParameters: [item.proposalId],
    });
    let isExists = false;
    contractCallList.map((callItem) => {
      if (callItem.contractAddress === item.contractAddress) {
        isExists = true;
        callItem.calls = [...callItem.calls, ...contractCallItem.calls];
        return;
      }
    });
    if (!isExists) contractCallList.push(contractCallItem);
  });
  if (contractCallList.length === 0) return [];
  console.log("contractCallList", contractCallList);
  const results: ContractCallResults = await multicall.call(contractCallList);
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
