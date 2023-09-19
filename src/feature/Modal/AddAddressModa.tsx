import FormItem from "@/components/Form/FormItem";
import Button from "@/components/library/Button";
import Input from "@/components/library/Input";
import Modal, {IModalRef} from "@/components/library/Modal";
import checkAddress from "@/utils/checkAddress";
import {Message} from "@/utils/toast";
import {forwardRef, useEffect, useImperativeHandle, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
export interface IAddressModalRef {
  open: () => void;
  close: () => void;
}
interface IAddressModal {
  defaultLabel?: string;
  defaultAddress?: string;
  onConfirm?: (address: string, label: string) => void;
}
const AddAddressModa = forwardRef<IAddressModalRef, IAddressModal>((props, ref) => {
  const {defaultAddress, defaultLabel, onConfirm} = props;
  const {t} = useTranslation();
  const modalRef = useRef<IModalRef>(null);
  const [name, setName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [nameError, setNameError] = useState<{error: boolean; errorMsg: string}>({
    error: false,
    errorMsg: "common.require",
  });
  const [addressError, setAddressError] = useState<{error: boolean; errorMsg: string}>({
    error: false,
    errorMsg: "common.notAddress",
  });
  useEffect(() => {
    setName(defaultLabel || "");
    setAddress(defaultAddress || "");
    setNameError({...nameError, error: false});
    setAddressError({...addressError, error: false});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultAddress, defaultLabel]);
  const confirmAdd = () => {
    if (name && address) {
      onConfirm && onConfirm(address, name);
      return Message.success(t("setting.addSuccess"));
    }
  };
  const changeName = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    const value = e.target.value;
    setAddressError({...nameError, error: !value});
    setName(value);
  };
  const changeAddress = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    const value = e.target.value;
    const isAddress = checkAddress(value);
    setNameError({...addressError, error: !isAddress});
    setAddress(value);
  };
  useImperativeHandle(ref, () => ({
    open() {
      modalRef.current?.refsetOpen(true);
    },
    close() {
      modalRef.current?.refsetOpen(false);
    },
  }));
  return (
    <Modal title={t("setting.add")} ref={modalRef}>
      <div className="p-6">
        <FormItem
          label="setting.name"
          isRequire
          error={nameError.error}
          errorMsg={nameError.errorMsg}
        >
          <Input defaultValue={name} onBlurCapture={changeName} />
        </FormItem>
        <FormItem
          label="setting.address"
          isRequire
          error={addressError.error}
          errorMsg={addressError.errorMsg}
        >
          <Input defaultValue={address} onBlurCapture={changeAddress} />
        </FormItem>
        <div className="h-[46px]">
          <Button className="w-full" onClick={confirmAdd}>
            {t("common.confirm")}
          </Button>
        </div>
      </div>
    </Modal>
  );
});

export default AddAddressModa;
