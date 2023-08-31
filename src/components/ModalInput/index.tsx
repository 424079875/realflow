import AddressModal, {IAddressModalRef} from "@/feature/Modal/AddressModal";
import Input from "../library/Input";
import {HiOutlineIdentification} from "react-icons/hi";
import {useRef} from "react";

const ModalInput = () => {
  const addressModalRef = useRef<IAddressModalRef>(null);
  const openAddressModal = () => {
    addressModalRef.current?.open();
  };
  return (
    <>
      <Input />
      <span
        className="absolute right-[15px] top-1/2 -translate-y-1/2 cursor-pointer"
        onClick={openAddressModal}
      >
        <HiOutlineIdentification size={20} />
      </span>
      <AddressModal ref={addressModalRef} title={"Address"} list={[]} />
    </>
  );
};

export default ModalInput;
