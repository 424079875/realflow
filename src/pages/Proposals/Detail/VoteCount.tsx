import Loading from "@/components/library/Loading";
import {addThousandSeparator} from "@/utils/formate/formateNumber";
import {useTranslation} from "react-i18next";
interface IVoteCount {
  count: string;
  symbol: string;
  loading?: boolean;
}
const VoteCount = (props: IVoteCount) => {
  const {count, symbol, loading = false} = props;
  const {t} = useTranslation();
  return (
    <div>
      <h2 className="pb-3 pt-3 text-sm tracking-wider">{t("proposals.votePower")}</h2>
      {loading ? (
        <Loading />
      ) : (
        <span className="text-text-color text-lg">
          {addThousandSeparator(count)} {symbol}
        </span>
      )}
    </div>
  );
};

export default VoteCount;
