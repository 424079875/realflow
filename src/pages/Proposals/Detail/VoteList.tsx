import {getProposalsVotes} from "@/graph/proposals/api";
import {IGraphGovernorVoteItem} from "@/type/graph";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
interface IVotteList {
  id: string;
  votes: number;
}
const VoteList = (props: IVotteList) => {
  const {id, votes} = props;
  const {t} = useTranslation();
  const [voteList, setVoteList] = useState<IGraphGovernorVoteItem[]>();
  useEffect(() => {
    if (id) {
      getProposalsVoteList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const getProposalsVoteList = async () => {
    const list = await getProposalsVotes(id);
    setVoteList(list);
  };
  return (
    <div className="bg-nav-bg rounded-xl p-5">
      <h3 className="pb-4">
        {t("proposals.create.execution")} {votes}
      </h3>
      <div className="flex flex-col gap-4">
        {voteList?.map((item) => (
          <div>
            <span>{item.voter.id}</span>
            <span>{item.power}</span>
            <span>{item.support}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VoteList;
