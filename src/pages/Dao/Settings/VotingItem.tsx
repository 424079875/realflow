import {addThousandSeparator} from "@/utils/formate/formateNumber";
import {ReactNode} from "react";
import {useTranslation} from "react-i18next";

interface IVotingItem {
  value: string | ReactNode;
  label: string;
  isReactNote?: boolean;
}
const VotingItem = ({value, label, isReactNote = false}: IVotingItem) => {
  const {t} = useTranslation();
  return (
    <div className="pb-4">
      <div className="pb-1 text-xs">{t(label)}</div>
      <div className=" text-heading font-semibold">
        {isReactNote ? value : addThousandSeparator(value as string)}
      </div>
    </div>
  );
};

export default VotingItem;
