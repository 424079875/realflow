import Loading from "@/components/library/Loading";
import {addThousandSeparator} from "@/utils/formate/formateNumber";
import {useEffect, useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {getEthersProvider} from "@/web3/ethersProvider";
import {formattedTime} from "@/utils/formate/formateDate";
import {IExplore} from "@/type/explore";
import {Link} from "react-router-dom";
interface IVoteCount {
  count: string;
  symbol: string;
  loading?: boolean;
  votingDelay: string;
  startBlock: string;
  endBlock: string;
  overview: IExplore;
}
const VoteCount = (props: IVoteCount) => {
  const {count, symbol, loading = false, votingDelay, startBlock, endBlock, overview} = props;
  const {t} = useTranslation();
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const vote = useMemo(() => {
    const isInteger = Number.isInteger(count);
    return isInteger ? count : Number(count).toFixed(0);
  }, [count]);
  useEffect(() => {
    fetchBlockTime();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startBlock, endBlock]);
  const fetchBlockTime = async () => {
    try {
      let resultStartTime: number = 0;
      let resultEndTime: number = 0;
      const provider = getEthersProvider();
      const _startBlockInfo = await provider.getBlock(parseInt(startBlock));
      const _endBlockInfo = await provider.getBlock(parseInt(endBlock));
      const block = await provider.getBlockNumber();
      const currentTime = new Date().getTime();
      if (_startBlockInfo) {
        resultStartTime = _startBlockInfo.timestamp * 1000;
      } else {
        const seconds = (parseInt(startBlock) - block) * 3;
        resultStartTime = currentTime + seconds * 1000; // seconds 为正值时，计算未来时间；为负值时，计算过去时间
      }
      setStartDate(formattedTime(new Date(resultStartTime).toString()));

      if (_endBlockInfo) {
        resultEndTime = _endBlockInfo.timestamp * 1000;
      } else {
        const seconds = (parseInt(endBlock) - block) * 3;
        resultEndTime = currentTime + seconds * 1000; // seconds 为正值时，计算未来时间；为负值时，计算过去时间
      }
      setEndDate(formattedTime(new Date(resultEndTime).toString()));
    } catch (err) {
      console.log("获取区块信息失败", err);
    }
  };
  return (
    <div className="bg-nav-bg rounded-xl text-sm p-4 shadow-cardShow mb-5">
      <h2 className="pb-4 text-base tracking-wider">{t("proposals.detail.info")}</h2>
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="flex justify-between items-center mb-3">
            <div className="whitespace-pre mr-2">{t("proposals.rule")}</div>
            <Link
              className="text-text-color font-semibold text-right line-clamp-1 text-ellipsis"
              to={`/${overview?.id}/settings`}
            >
              {overview?.metadata?.name}
            </Link>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span>{t("proposals.votePower")}</span>
            <span className="text-text-color font-semibold">
              {addThousandSeparator(vote)} {symbol}
            </span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span>{t("proposals.snapshotAt")}</span>
            <span className="text-text-color font-semibold">
              {startBlock && votingDelay ? parseInt(startBlock) - parseInt(votingDelay) : ""}
            </span>
          </div>
          <div className="flex justify-between items-center  mb-3">
            <span>{t("proposals.detail.startDate")}</span>
            <span className="text-text-color font-semibold">{startDate}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>{t("proposals.detail.endDate")}</span>
            <span className="text-text-color font-semibold">{endDate}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default VoteCount;
