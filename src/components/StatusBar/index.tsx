import {addThousandSeparator} from "@/utils/formate/formateNumber";
import classNames from "classnames";
import AgreeIcon from "./AgreeIcon";
import {useTranslation} from "react-i18next";
interface IStatusBar {
  agreeCount: number;
  disagreeCount: number;
  abstainCount: number;
  vote: number;
  voteSymbal: string;
}
const StatusBar = ({agreeCount, disagreeCount, abstainCount, vote, voteSymbal}: IStatusBar) => {
  const {t} = useTranslation();
  const totalVotes = agreeCount + disagreeCount + abstainCount;
  const agreePercentage = (agreeCount / totalVotes) * 100;
  const disagreePercentage = (disagreeCount / totalVotes) * 100;
  const abstainPercentage = (abstainCount / totalVotes) * 100;
  return (
    <div className="w-full pt-6">
      <h2>{t("proposals.results")}</h2>
      <div className="flex items-center gap-2 my-3">
        <span className="flex items-center gap-1">
          <AgreeIcon />
          <span className=" text-text-color">
            {addThousandSeparator(vote.toString())} {voteSymbal}
          </span>
        </span>
        <span>{agreePercentage}%</span>
      </div>
      <div className="w-full flex h-1.5">
        <span
          className={`bg-green-500 text-white text-center ${
            agreePercentage === 100 ? "rounded" : "rounded-l-lg"
          }`}
          style={{width: `${agreePercentage}%`}}
        />
        <span
          className={classNames(
            "bg-red-500 text-white text-center",
            disagreePercentage === 100 && "rounded",
            agreePercentage === 0 && "rounded-l-lg",
            abstainPercentage === 0 && "rounded-r-lg",
          )}
          style={{width: `${disagreePercentage}%`}}
        />
        <span
          className={classNames(
            "bg-gray-500 text-white text-center",
            abstainPercentage === 100 && "rounded",
            (agreePercentage > 0 || disagreePercentage > 0) && "rounded-r-lg",
          )}
          style={{width: `${abstainPercentage}%`}}
        />
      </div>
    </div>
  );
};

export default StatusBar;
