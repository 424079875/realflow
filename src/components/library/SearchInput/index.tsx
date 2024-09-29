import {FiSearch} from "react-icons/fi";
import Input from "../Input";
import {useTranslation} from "react-i18next";
interface ISearchInput {
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlurCapture?: React.FocusEventHandler<HTMLInputElement>;
}
const SearchInput = (props: ISearchInput) => {
  const {defaultValue, onBlurCapture, onChange} = props;
  const {t} = useTranslation();

  return (
    <div className="flex items-center gap-2 p-4 border-b">
      <Input
        className="bg-global-bg w-full"
        placeholder={t("common.search")}
        prepend={<FiSearch className="ml-4" size={28} />}
        defaultValue={defaultValue}
        onChange={onChange}
        onBlurCapture={onBlurCapture}
      />
    </div>
  );
};

export default SearchInput;
