import {forwardRef, useImperativeHandle, useRef} from "react";
import ListModal, {IListModalRef} from "./ListModal";
import {IListItem} from "./ListItem";
export interface IAddressModalRef {
  open: () => void;
  close: () => void;
}
interface IAddressModal {
  title: string;
  list: IListItem[];
  onSelect: (value: IListItem) => void;
}
const AddressModal = forwardRef<IAddressModalRef, IAddressModal>((props, ref) => {
  const {title, list, onSelect} = props;
  const listModalRef = useRef<IListModalRef>(null);
  useImperativeHandle(ref, () => ({
    close: () => listModalRef.current?.close(),
    open: () => listModalRef.current?.open(),
  }));
  return <ListModal ref={listModalRef} title={title} list={list} onSelect={onSelect} />;
});

export default AddressModal;
