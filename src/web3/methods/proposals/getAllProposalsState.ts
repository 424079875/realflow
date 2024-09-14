import {readContract} from "@wagmi/core";
import {GovernorAbi} from "@/utils/constants/assets";
import { chainInfo } from "@/utils/constants/global";

const getAllProposalsState = async (addressList: {govAddress: string; proposalId: string}[]) => {
  const envChainId = chainInfo.chainId;

  const results = await Promise.all(
    addressList.map(async (item) => {
      console.log("item", item);
      const res = (await readContract({
        address: item.govAddress as `0x${string}`,
        abi: GovernorAbi,
        chainId: envChainId,
        functionName: "state",
        args: [item.proposalId],
      })) as string;
      return res;
    }),
  );
  //  //console.log("results",results);
  return results;
};

export default getAllProposalsState;
