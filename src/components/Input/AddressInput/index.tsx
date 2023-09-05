import FormItem from "../../Form/FormItem";
import ModalInput from "./ModalInput";
import {IListItem} from "@/feature/Modal/ListItem";
interface IAddressInput {
  label: string;
  list: IListItem[];
  placeholder?: string;
  modalTitle?: string;
  defaultValue?: string;
  error?: boolean;
  errorMsg?: string;
  onChange?: (address: string) => void;
}
const AddressInput = (props: IAddressInput) => {
  const {
    label,
    placeholder,
    list,
    defaultValue,
    modalTitle = "",
    error = false,
    errorMsg,
    onChange,
  } = props;
  return (
    <FormItem label={label} isRequire error={error} errorMsg={errorMsg}>
      <ModalInput
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder={placeholder}
        list={list}
        title={modalTitle}
      />
    </FormItem>
  );
};

export default AddressInput;
