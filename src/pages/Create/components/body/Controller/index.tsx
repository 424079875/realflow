import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setController, setisCreateding} from "@/store/module/create";
import checkAddress from "@/utils/checkAddress";
import {useState} from "react";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import {useNetwork, useSwitchNetwork} from "wagmi";
import useCreate from "@/pages/Create/hook/useCreate";
import useEnvChainId from "@/Hook/common/useEnvChainId";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";

const Controller = () => {
  const {chain} = useNetwork();
  const {switchNetwork} = useSwitchNetwork();
  const envChainId = useEnvChainId();
  const dispatch = useAppDispatch();
  const {createGov} = useCreate();
  const [error, setError] = useState<boolean>(false);
  const {t} = useTranslation();
  const controller = useAppSelector((state) => state.create.controller);
  const errorMessage = t("common.notAddress");
  const {signData, isSignatureCached} = useSignMessageHandler();
  // useEffect(() => {
  //   if (signature) {
  //     createDao();
  //   }
  // }, [signature]);
  const changeValue = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value;
    dispatch(setController(value));
    const isAddress = checkAddress(value);
    setError(!isAddress);
  };
  const createDao = () => {
    //console.log("create");
    if (chain?.id !== envChainId) {
      return switchNetwork && switchNetwork(envChainId);
    }
    if (!isSignatureCached(import.meta.env.VITE_SIGN_DATA)) {
      return signData(import.meta.env.VITE_SIGN_DATA);
    }
    dispatch(setisCreateding(true));
    createGov();
    //upload info to ipfs;
  };
  return (
    <div>
      <FormItem error={error} label={t("create.controller.title")} errorMsg={errorMessage}>
        <Input defaultValue={controller} onBlurCapture={changeValue} />
      </FormItem>
      <FormButton nextText="create.createButton" isNext={!error} handleNext={createDao} />
    </div>
  );
};

export default Controller;
