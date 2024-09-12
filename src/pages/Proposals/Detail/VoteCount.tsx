import Loading from "@/components/library/Loading";
import {addThousandSeparator} from "@/utils/formate/formateNumber";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";
interface IVoteCount {
  count: string;
  symbol: string;
  loading?: boolean;
  blockNumber: string;
}
const VoteCount = (props: IVoteCount) => {
  const {count, symbol, loading = false, blockNumber} = props;
  const {t} = useTranslation();
  const vote = useMemo(() => {
    const isInteger = Number.isInteger(count);
    return isInteger ? count : Number(count).toFixed(0);
  }, [count]);
  return (
    <div className="bg-nav-bg rounded-xl p-4 shadow-cardShow mb-5">
      <h2 className="pb-3 text-sm tracking-wider">{t("proposals.detail.info")}</h2>
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="flex justify-between items-center mb-3">
            <span>{t("proposals.votePower")}</span>
            <span className="text-text-color font-semibold">
              {addThousandSeparator(vote)} {symbol}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span>{t("proposals.snapshotAt")}</span>
            <span className="text-text-color font-semibold">{blockNumber}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default VoteCount;
