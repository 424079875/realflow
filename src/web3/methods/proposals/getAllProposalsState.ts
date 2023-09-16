import {readContract} from "@wagmi/core";
import {GovernorAbi} from "@/utils/constants/assets";

const getAllProposalsState = async (addressList: {govAddress: string; proposalId: string}[]) => {
  const results = await Promise.all(
    addressList.map(async (item) => {
      console.log("item", item);
      const res = (await readContract({
        address: item.govAddress as `0x${string}`,
        abi: GovernorAbi,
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
