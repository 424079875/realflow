import {follow} from "@/api";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import useGetVote from "@/pages/Dao/hook/useGetVote";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {upDateFollowList} from "@/store/module/common";
import {setIsReloadDetail} from "@/store/module/proposals";
import {IExplore} from "@/type/explore";
import {GovernorAbi} from "@/utils/constants/assets";
import {Message} from "@/utils/toast";
import errorMessage from "@/web3/methods/formateError";
import writeContractUtil from "@/web3/writeContract";
import {useCallback, useState} from "react";
import {useTranslation} from "react-i18next";
import {useAccount} from "wagmi";

const useCastVote = (overview: IExplore) => {
  const {t} = useTranslation();
  const {voteCount, voteLoading, governorAddress} = useGetVote();
  const {address} = useAccount();
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const {signData} = useSignMessageHandler();
  const followList = useAppSelector((state) => state.common.followList);
  const castVote = useCallback(
    async (proposalId: string, type: 0 | 1 | 2) => {
      try {
        if (voteCount === "0") return;
        setLoading(true);
        if (!followList.some((item) => item.hash === overview.hash)) {
          const sig = await signData();
          if (sig) {
            follow({
              sig: sig,
              space: overview.hash,
              follower: address,
            }).then(() => {
              dispatch(upDateFollowList());
            });
          } else {
            return setLoading(false);
          }
        }
        await writeContractUtil({
          contractAddress: governorAddress,
          functionName: "castVote",
          abi: GovernorAbi,
          args: [proposalId, type],
        });
        Message.success(t("proposals.voteSuccess"));
        setLoading(false);
        dispatch(setIsReloadDetail(true));
      } catch (err) {
        errorMessage(err);
        setLoading(false);
      }
    },
    [voteCount, governorAddress, overview, address, followList, dispatch, signData, t],
  );
  return {
    castVote,
    voteLoading,
    loading,
  };
};

export default useCastVote;
