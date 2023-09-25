import {readContract} from "@wagmi/core";
import {GovernorAbi} from "@/utils/constants/assets";
import fetchEnvChainId from "@/utils/method/fetchEnvChainId";

const getAllProposalsState = async (addressList: {govAddress: string; proposalId: string}[]) => {
  const envChainId = fetchEnvChainId();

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
