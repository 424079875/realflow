import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setController} from "@/store/module/create";
import checkAddress from "@/utils/checkAddress";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import {useAccount} from "wagmi";

const Controller = () => {
  const dispatch = useAppDispatch();
  const {address} = useAccount();
  const [error, setError] = useState<boolean>(false);
  const {t} = useTranslation();
  const controller = useAppSelector((state) => state.create.controller);
  const errorMessage = t("common.notAddress");
  useEffect(() => {
    if (address) {
      dispatch(setController(address));
    }
  }, [address, dispatch]);
  const changeValue = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value;
    dispatch(setController(value));
    const isAddress = checkAddress(value);
    setError(!isAddress);
  };
  return (
    <div>
      <FormItem error={error} label={t("create.controller.title")} errorMsg={errorMessage}>
        <Input defaultValue={controller} onBlurCapture={changeValue} />
      </FormItem>
      <FormButton isNext={!error} />
    </div>
  );
};

export default Controller;
