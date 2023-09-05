import Input from "../Input";
import {PiMagnifyingGlassBold} from "react-icons/pi";
interface ISearchInput {
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlurCapture?: React.FocusEventHandler<HTMLInputElement>;
}
const SearchInput = (props: ISearchInput) => {
  const {defaultValue, onBlurCapture, onChange} = props;
  return (
    <div className="flex items-center gap-2 p-4 border-b">
      <PiMagnifyingGlassBold size={20} />
      <Input
        className="bg-global-bg"
        placeholder="Search"
        defaultValue={defaultValue}
        onChange={onChange}
        onBlurCapture={onBlurCapture}
      />
    </div>
  );
};

export default SearchInput;
