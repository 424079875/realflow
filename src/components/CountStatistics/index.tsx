import {formatNumber} from "@/utils/formate/formateNumber";
import {AnchorHTMLAttributes} from "react";
import {formatEther} from "viem";
interface ICountStatistics extends AnchorHTMLAttributes<HTMLDivElement> {
  proposals: number;
  votes: string;
}
const CountStatistics = (props: ICountStatistics) => {
  const {proposals, votes, className = ""} = props;
  return (
    <div className={className}>
      <b className="text-text-color">{formatNumber(proposals ? proposals : "0", "symbol")}</b>
      <span> proposals · </span>
      <b className="text-text-color">
        {formatNumber(votes ? formatEther(votes as unknown as bigint) : "0", "symbol")}
      </b>
      <span> votes</span>
    </div>
  );
};

export default CountStatistics;
