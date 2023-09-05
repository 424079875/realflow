import {HiOutlineCube} from "react-icons/hi";
import AuthItem from "./AuthItem";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";

const Auths = () => {
  const {t} = useTranslation();
  return (
    <div>
      <AuthItem
        disabled
        icon={<HiOutlineCube size={20} className="mx-3" />}
        label={t("create.auths.hashTitle")}
        desc={t("create.auths.hashDesc")}
      />
      <FormButton classNmae="mt-4" isNext={true} />
    </div>
  );
};

export default Auths;
