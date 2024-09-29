import FormItem from "@/components/Form/FormItem";
import EditBox from "./EditBox";
import Header from "./Header";
import Input from "@/components/library/Input";
import Excution from "./Excution";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setContent, setDiscustion, setTitle} from "@/store/module/proposals";
import {useMemo} from "react";
import usePublish from "../hook/usePublish";
import useVote from "../hook/useVote";
import {useTranslation} from "react-i18next";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {chainInfo} from "@/utils/constants/global";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import {follow} from "@/api";
import {upDateFollowList} from "@/store/module/common";

const CreateProposals = () => {
  const {isDisconnected, address} = useAccount();
  const {chain} = useNetwork();
  const envChain = chainInfo.chainId;
  const {switchNetwork} = useSwitchNetwork();
  const {openConnectModal} = useConnectModal();
  const {t} = useTranslation();
  const {isCreate, voteLoading, overview} = useVote("");
  const dispatch = useAppDispatch();
  const {isLoading, createProposals} = usePublish(
    overview.id,
    overview?.currentStrategy?.strategyReference,
  );
  const content = useAppSelector((state) => state.proposals.content);
  const title = useAppSelector((state) => state.proposals.title);
  const discustion = useAppSelector((state) => state.proposals.discustion);
  const isPublish = useMemo(() => {
    if (!isCreate) return false;
    const isCan = !!(title && content);
    return isCan;
  }, [title, content, isCreate]);
  const {signData} = useSignMessageHandler();
  const followList = useAppSelector((state) => state.common.followList);
  const changeMarkdown = (value: string) => {
    dispatch(setContent(value));
  };
  const changeTitle = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setTitle(e.target.value));
  };
  const changeDiscustion = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setDiscustion(e.target.value));
  };
  const onPublish = async () => {
    if (isDisconnected) {
      return openConnectModal && openConnectModal();
    }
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
        return;
      }
    }

    if (chain?.id !== envChain) {
      return switchNetwork && switchNetwork(envChain);
    }
    createProposals();
  };
  return (
    <div>
      <Header publish={isPublish} onPublish={onPublish} isLoading={voteLoading || isLoading} />
      <div className="pt-8 px-4 max-w-xl mx-auto md:mx-auto pb-10">
        {!isCreate && !voteLoading && (
          <span className="block py-3 px-4 bg-error text-sm text-white rounded-lg mb-6">
            {t("proposals.create.notVote")}
          </span>
        )}
        <FormItem label={"proposals.create.title"}>
          <Input defaultValue={title} onChange={changeTitle} />
        </FormItem>
        <EditBox defaultValue={content} onChangeMarkdwon={changeMarkdown} />
        <FormItem className="pt-6" label={"proposals.create.discustion"}>
          <Input
            placeholder="https://t.me/xxx"
            defaultValue={discustion}
            onChange={changeDiscustion}
          />
        </FormItem>
        <Excution overview={overview} />
      </div>
    </div>
  );
};

export default CreateProposals;
