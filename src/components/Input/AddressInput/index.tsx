import useAddressList from "@/Hook/common/useAddressList";
import FormItem from "../../Form/FormItem";
import ModalInput from "./ModalInput";
import {IListItem} from "@/feature/Modal/ListItem";
interface IAddressInput {
  label: string;
  list?: IListItem[];
  placeholder?: string;
  modalTitle?: string;
  defaultValue?: string;
  error?: boolean;
  errorMsg?: string;
  loading?: boolean;
  formItemClassName?: string;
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
    loading = false,
    errorMsg,
    formItemClassName = "",
    onChange,
  } = props;
  const accountList = useAddressList();
  return (
    <FormItem
      className={formItemClassName}
      label={label}
      isRequire
      error={error}
      errorMsg={errorMsg}
    >
      <ModalInput
        loading={loading}
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder={placeholder}
        list={list ? list : accountList}
        title={modalTitle}
        error={error}
      />
    </FormItem>
  );
};

export default AddressInput;
