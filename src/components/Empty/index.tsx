import {useTranslation} from "react-i18next";
import {HiOutlineExclamationCircle} from "react-icons/hi";

const Empty = ({tips}: {tips?: string}) => {
  const {t} = useTranslation();
  return (
    <div className="flex items-center justify-start w-full gap-2 text-text-color">
      <HiOutlineExclamationCircle size={20} />
      <span>{t(tips ? tips : "dao.empty")}</span>
    </div>
  );
};

export default Empty;
