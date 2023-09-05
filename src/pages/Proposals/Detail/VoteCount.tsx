import {addThousandSeparator} from "@/utils/formate/formateNumber";
import {useTranslation} from "react-i18next";
interface IVoteCount {
  count: string;
  symbol: string;
  status: number;
}
const VoteCount = (props: IVoteCount) => {
  const {count, symbol, status} = props;
  const {t} = useTranslation();
  return (
    <div>
      <h2 className="pb-3">{t("proposals.castVote")}</h2>
      {status === 0 && (
        <span>
          {addThousandSeparator(count)} {symbol}
        </span>
      )}
      {status !== 0 && <span>{t("proposals.closeVote")}</span>}
    </div>
  );
};

export default VoteCount;
