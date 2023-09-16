import useGetVote from "@/pages/Dao/hook/useGetVote";
import {GovernorAbi} from "@/utils/constants/assets";
import {Message} from "@/utils/toast";
import errorMessage from "@/web3/methods/formateError";
import writeContractUtil from "@/web3/writeContract";
import {useCallback, useState} from "react";

const useCastVote = () => {
  const {voteCount, voteLoading, governorAddress} = useGetVote();
  const [loading, setLoading] = useState<boolean>(false);
  const castVote = useCallback(
    async (proposalId: string, type: 0 | 1 | 2) => {
      try {
        if (voteCount === "0") return;
        setLoading(true);
        await writeContractUtil({
          contractAddress: governorAddress,
          functionName: "castVote",
          abi: GovernorAbi,
          args: [proposalId, type],
        });
        Message.success("proposals.voteSuccess");
        setLoading(false);
      } catch (err) {
        errorMessage(err);
        setLoading(false);
      }
    },
    [voteCount, governorAddress],
  );
  return {
    castVote,
    voteLoading,
    loading,
  };
};

export default useCastVote;
