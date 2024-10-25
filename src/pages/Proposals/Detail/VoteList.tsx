import CopyButton from "@/components/Button/CopyButton";
import ToolTip from "@/components/library/ToolTip";
import {getProposalsVotes} from "@/graph/proposals/api";
import {IGraphGovernorVoteItem} from "@/type/graph";
import formateAddress from "@/utils/formate/formateAddress";
import {formatNumber, formatTokenAmount} from "@/utils/formate/formateNumber";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
interface IVotteList {
  id: string;
  votes: number;
  symbol: string;
  decimals: string;
}
const VoteList = (props: IVotteList) => {
  const {id, votes, symbol, decimals} = props;
  const {t} = useTranslation();
  const [voteList, setVoteList] = useState<IGraphGovernorVoteItem[]>([]);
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
        {t("proposals.detail.voteNum")}（{Math.floor(votes)}）
      </h3>
      <div className="overflow-x-auto">
        <table className="table-auto  border-spacing-2 border-separate text-left">
          <thead className="text-base">
            <tr>
              <th className="min-w-[190px]">{t("common.address")}</th>
              <th className="min-w-[130px]">{t("proposals.castVote")}</th>
              <th className="min-w-[50px]">{t("proposals.create.amount")}</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {voteList?.map((item) => (
              <tr key={item.id}>
                <td className="flex items-center">
                  <ToolTip anchor={`.voteList_address_${item.voter.id}`} content={item.voter.id}>
                    <span className={`voteList_address_${item.voter.id}`}>
                      {formateAddress(item.voter.id)}
                    </span>
                  </ToolTip>
                  <CopyButton
                    text={item.voter.id}
                    className="border-none !w-8 !h-8 !bg-transparent  md:hover:!text-primary-color"
                  />
                </td>
                <td>{t(`proposals.detail.${item.support}`)}</td>
                <td>
                  <ToolTip
                    anchor={`.power_${item.voter.id}`}
                    content={formatTokenAmount(item.power, decimals).toString()}
                  >
                    <span className={`power_${item.voter.id}`}>
                      {formatNumber(formatTokenAmount(item.power, decimals), "symbol")} {symbol}
                    </span>
                  </ToolTip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VoteList;
