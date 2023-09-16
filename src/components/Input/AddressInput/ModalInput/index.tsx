import AddressModal, {IAddressModalRef} from "@/feature/Modal/AddressModal";
import Input from "../../../library/Input";
import {HiOutlineIdentification} from "react-icons/hi";
import {useRef} from "react";
import {IListItem} from "@/feature/Modal/ListItem";
import Loading from "@/components/library/Loading";
interface IModalInput {
  list: IListItem[];
  title: string;
  loading?: boolean;
  placeholder?: string;
  defaultValue?: string;
  onInputBlurCapture?: React.FocusEventHandler<HTMLInputElement>;
  onInputChange?: React.ChangeEventHandler<HTMLInputElement>;
  onSelect?: (value: IListItem) => void;
  onChange?: (address: string) => void;
}
const ModalInput = (props: IModalInput) => {
  const {
    list,
    title,
    placeholder,
    defaultValue,
    loading = false,
    onInputBlurCapture,
    onInputChange,
    onSelect,
    onChange,
  } = props;
  const addressModalRef = useRef<IAddressModalRef>(null);
  const openAddressModal = () => {
    if (loading) return;
    addressModalRef.current?.open();
  };
  const handleSelect = (value: IListItem) => {
    onSelect && onSelect(value);
    handleChange(value.value);
    addressModalRef.current?.close();
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onInputChange && onInputChange(e);
  };
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    onInputBlurCapture && onInputBlurCapture(e);
    handleChange(e.target.value);
  };
  const handleChange = (address: string) => {
    onChange && onChange(address);
  };
  return (
    <>
      <Input
        className="!w-[90%]"
        defaultValue={defaultValue}
        placeholder={placeholder}
        onChange={handleInputChange}
        onBlurCapture={handleInputBlur}
      />
      <span
        className="absolute right-[15px] top-1/2 -translate-y-1/2 cursor-pointer"
        onClick={openAddressModal}
      >
        {loading ? <Loading /> : <HiOutlineIdentification size={20} />}
      </span>
      <AddressModal ref={addressModalRef} title={title} list={list} onSelect={handleSelect} />
    </>
  );
};

export default ModalInput;
