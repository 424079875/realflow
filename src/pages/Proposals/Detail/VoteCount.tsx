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
    return isInteger ? count : Number(count).toFixed(2);
  }, [count]);
  return (
    <div>
      <h2 className="pb-3 pt-3 text-sm tracking-wider">{t("proposals.votePower")}</h2>
      {loading ? (
        <Loading />
      ) : (
        <>
          <span className="text-text-color text-lg">
            {addThousandSeparator(vote)} {symbol}
          </span>
          <br></br>
          <span className="text-text-color-gray text-sm">
            {t("proposals.snapshotAt")} {blockNumber}
          </span>
        </>
      )}
    </div>
  );
};

export default VoteCount;
