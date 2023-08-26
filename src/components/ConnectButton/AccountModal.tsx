import {PropsWithChildren, forwardRef, useImperativeHandle, useRef} from "react";
import Modal, {IModalRef} from "../library/Modal";
import Button from "../library/Button";
import UserButton from "./UserButton";
export interface IAccountModalRef {
  open: () => void;
  close: () => void;
}
export interface IAccountModal {
  address: string;
  displayName: string;
}
const AccountModal = forwardRef<IAccountModalRef, PropsWithChildren<IAccountModal>>(
  (props, ref) => {
    const {address, displayName} = props;
    const modalRef = useRef<IModalRef>(null);
    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.refsetOpen(true),
      close: () => modalRef.current?.refsetOpen(false),
    }));
    const openUserDetail = () => {};
    return (
      <Modal title="Account" ref={modalRef}>
        <div className="flex flex-col p-6 gap-2">
          <UserButton
            external
            onClick={openUserDetail}
            address={address}
            displayName={displayName}
          />
          <Button>Settings</Button>
          <Button className=" text-red-400">Log Out</Button>
        </div>
      </Modal>
    );
  },
);

export default AccountModal;
