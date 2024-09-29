import {formatNumber} from "@/utils/formate/formateNumber";
import {useTranslation} from "react-i18next";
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
    <div className="w-full bg-nav-bg text-sm rounded-xl p-4 shadow-cardShow mb-5 text-[12px]">
      <h2 className=" text-base tracking-wider">{t("proposals.results")}</h2>
      <div className="flex justify-between items-center gap-2 mt-4 mb-1">
        <span>{t("proposals.detail.agree")}</span>
        <span className="flex items-center gap-1 text-primary-color">
          <span className="pr-1 ">
            {formatNumber(agreeCount.toString(), "symbol")} {voteSymbal}
          </span>
          <span>{agreePercentage.toFixed(2)}%</span>
        </span>
      </div>
      <div className="w-full flex h-1.5">
        <span
          className={`bg-primary-color text-white text-center ${
            agreePercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${agreePercentage}%`}}
        />
        <span
          className={`bg-[#F1F3FF] text-white text-center ${
            agreePercentage === 0 ? "rounded" : "rounded-r-lg"
          }`}
          style={{width: `${100 - agreePercentage}%`}}
        />
      </div>

      <div className="flex justify-between items-center gap-2 mt-4 mb-1">
        <span>{t("proposals.detail.against")}</span>
        <span className="flex items-center gap-1 text-[#FF7777]">
          <span className="pr-1 ">
            {formatNumber(disagreeCount.toString(), "symbol")} {voteSymbal}
          </span>
          <span>{disagreePercentage.toFixed(2)}%</span>
        </span>
      </div>

      <div className="w-full flex h-1.5">
        <span
          className={`bg-[#FF7777] text-white text-center ${
            disagreePercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${disagreePercentage}%`}}
        />
        <span
          className={`bg-[#FFF1F1] text-white text-center ${
            disagreePercentage === 0 ? "rounded" : "rounded-r-lg"
          }`}
          style={{width: `${100 - disagreePercentage}%`}}
        />
      </div>

      <div className="flex justify-between items-center gap-2 mt-4 mb-1">
        <span>{t("proposals.detail.abstain")}</span>
        <span className="flex items-center gap-1 text-[#8571FF]">
          <span className="pr-1 ">
            {formatNumber(abstainCount.toString(), "symbol")} {voteSymbal}
          </span>
          <span>{abstainPercentage.toFixed(2)}%</span>
        </span>
      </div>
      <div className="w-full flex h-1.5">
        <span
          className={`bg-[#8571FF] text-white text-center ${
            abstainPercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${abstainPercentage}%`}}
        />
        <span
          className={`bg-[#F3F1FF] text-white text-center ${
            abstainPercentage === 0 ? "rounded" : "rounded-r-lg"
          }`}
          style={{width: `${100 - abstainPercentage}%`}}
        />
      </div>
    </div>
  );
};

export default StatusBar;
