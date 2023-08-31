import Modal, {IModalRef} from "@/components/library/Modal";
import {forwardRef, useImperativeHandle, useRef} from "react";
import ListItem from "./ListItem";

interface IListItem {
  avatar: string;
  label: string;
  desc: string;
  disabled?: boolean;
}
export interface IListModalRef {
  open: () => void;
  close: () => void;
}
interface IListModal {
  title: string;
  list: IListItem[];
}
const ListModal = forwardRef<IListModalRef, IListModal>((props, ref) => {
  const {title} = props;
  const modalRef = useRef<IModalRef>(null);
  useImperativeHandle(ref, () => ({
    open: () => modalRef.current?.refsetOpen(true),
    close: () => modalRef.current?.refsetOpen(false),
  }));
  return (
    <Modal title={title} ref={modalRef}>
      <div className=" px-4 py-3">
        <ListItem />
      </div>
    </Modal>
  );
});

export default ListModal;
