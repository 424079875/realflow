import {forwardRef, useImperativeHandle, useRef} from "react";
import ListModal, {IListModalRef} from "./ListModal";
interface IListItem {
  avatar: string;
  label: string;
  desc: string;
  disabled?: boolean;
}
export interface IAddressModalRef {
  open: () => void;
  close: () => void;
}
interface IAddressModal {
  title: string;
  list: IListItem[];
}
const AddressModal = forwardRef<IAddressModalRef, IAddressModal>((props, ref) => {
  const {title, list} = props;
  const listModalRef = useRef<IListModalRef>(null);
  useImperativeHandle(ref, () => ({
    close: () => listModalRef.current?.close(),
    open: () => listModalRef.current?.open(),
  }));
  return <ListModal ref={listModalRef} title={title} list={list} />;
});

export default AddressModal;
