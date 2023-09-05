import {addThousandSeparator} from "@/utils/formate/formateNumber";
import {useTranslation} from "react-i18next";

interface IVotingItem {
  value: string;
  label: string;
}
const VotingItem = ({value, label}: IVotingItem) => {
  const {t} = useTranslation();
  return (
    <div className="pb-4">
      <div>{t(label)}</div>
      <div className=" text-heading font-semibold">{addThousandSeparator(value)}</div>
    </div>
  );
};

export default VotingItem;
