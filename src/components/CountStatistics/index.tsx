import {formatNumber} from "@/utils/formate/formateNumber";
import {AnchorHTMLAttributes} from "react";
import {formatEther} from "viem";
import {useTranslation} from "react-i18next";
interface ICountStatistics extends AnchorHTMLAttributes<HTMLDivElement> {
  proposals: number;
  votes: string;
}
const CountStatistics = (props: ICountStatistics) => {
  const {proposals, votes, className = ""} = props;
  const {t} = useTranslation();
  return (
    <div className={className}>
      <b className="text-text-color">{formatNumber(proposals ? proposals : "0", "symbol")}</b>
      <span> {t("dao.aside.proposals")} </span>
      <b className="text-text-color">
        {formatNumber(votes ? formatEther(votes as unknown as bigint) : "0", "symbol")}
      </b>
      <span> {t("dao.vote")} </span>
    </div>
  );
};

export default CountStatistics;
