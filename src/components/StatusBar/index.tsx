import {formatNumber} from "@/utils/formate/formateNumber";
import AgreeIcon from "./AgreeIcon";
import {useTranslation} from "react-i18next";
import DisagreeIcon from "./DisagreeIcon";
import AbstainIcon from "./AbstainIcon";
interface IStatusBar {
  agreeCount: number;
  disagreeCount: number;
  abstainCount: number;
  // vote: number;
  voteSymbal: string;
}
const StatusBar = ({agreeCount, disagreeCount, abstainCount, voteSymbal}: IStatusBar) => {
  const {t} = useTranslation();
  const totalVotes = agreeCount + disagreeCount + abstainCount;
  console.log("totalVotes", totalVotes);
  const agreePercentage = (agreeCount / totalVotes) * 100 || 0;
  console.log("agreePercentage", agreePercentage);
  const disagreePercentage = (disagreeCount / totalVotes) * 100 || 0;
  const abstainPercentage = (abstainCount / totalVotes) * 100 || 0;
  return (
    <div className="w-full pt-8">
      <h2 className=" text-sm tracking-wider">{t("proposals.results")}</h2>
      <div className="flex items-center gap-2 my-3">
        <span className="flex items-center gap-1">
          <AgreeIcon />
          <span className="pl-1 text-text-color">
            {formatNumber(agreeCount.toString(), "symbol")} {voteSymbal}
          </span>
        </span>
        <span>{agreePercentage.toFixed(2)}%</span>
      </div>
      <div className="w-full flex h-1.5">
        <span
          className={`bg-green-500 text-white text-center ${
            agreePercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${agreePercentage}%`}}
        />
        <span
          className={`bg-gray-300 text-white text-center ${
            agreePercentage === 0 ? "rounded" : "rounded-r-lg"
          }`}
          style={{width: `${100 - agreePercentage}%`}}
        />
      </div>
      <div className="flex items-center gap-2 my-3">
        <span className="flex items-center gap-1">
          <DisagreeIcon />
          <span className="pl-1 text-text-color">
            {formatNumber(disagreeCount.toString(), "symbol")} {voteSymbal}
          </span>
        </span>
        <span>{disagreePercentage.toFixed(2)}%</span>
      </div>

      <div className="w-full flex h-1.5">
        <span
          className={`bg-red-500 text-white text-center ${
            disagreePercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${disagreePercentage}%`}}
        />
        <span
          className={`bg-gray-300 text-white text-center ${
            disagreePercentage === 0 ? "rounded" : "rounded-r-lg"
          }`}
          style={{width: `${100 - disagreePercentage}%`}}
        />
      </div>
      <div className="flex items-center gap-2 my-3">
        <span className="flex items-center gap-1">
          <AbstainIcon />
          <span className="pl-1 text-text-color">
            {formatNumber(abstainCount.toString(), "symbol")} {voteSymbal}
          </span>
        </span>
        <span>{abstainPercentage.toFixed(2)}%</span>
      </div>
      <div className="w-full flex h-1.5">
        <span
          className={`bg-gray-500 text-white text-center ${
            abstainPercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${abstainPercentage}%`}}
        />
        <span
          className={`bg-gray-300 text-white text-center ${
            abstainPercentage === 0 ? "rounded" : "rounded-r-lg"
          }`}
          style={{width: `${100 - abstainPercentage}%`}}
        />
      </div>
    </div>
  );
};

export default StatusBar;
