import {PropsWithChildren, forwardRef, useImperativeHandle, useRef} from "react";
import Modal, {IModalRef} from "../library/Modal";
import Button from "../library/Button";
import UserButton from "./UserButton";
import {useDisconnect} from "wagmi";
import {useTranslation} from "react-i18next";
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
    const {t} = useTranslation();
    const {disconnect} = useDisconnect();
    const modalRef = useRef<IModalRef>(null);
    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.refsetOpen(true),
      close: () => modalRef.current?.refsetOpen(false),
    }));
    const openUserDetail = () => {};
    return (
      <Modal title={t("header.account")} ref={modalRef}>
        <div className="flex flex-col p-6 gap-2">
          <UserButton
            className="w-full"
            external
            onClick={openUserDetail}
            address={address}
            displayName={displayName}
          />
          <Button>{t("header.settings")}</Button>
          <Button onClick={() => disconnect()} className=" text-red-500">
            {t("header.logout")}
          </Button>
        </div>
      </Modal>
    );
  },
);

export default AccountModal;
