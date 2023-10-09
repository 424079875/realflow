import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setExecutionItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";
import TimeLock from "../TimeLockInput";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";
import {useState} from "react";
import checkNumber from "@/utils/checkNumber";
const minQuorum = import.meta.env.VITE_MIN_QUORUM;

const Executions = () => {
  const dispatch = useAppDispatch();
  const {executionIsNext} = useIsNext();
  const {t} = useTranslation();
  const [error, setError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const quorum = useAppSelector((state) => state.create.execution.quorum);
  const changQuorum = (e: React.FocusEvent<HTMLInputElement>) => {
    let errorTemp = false;
    let errorMsgTemp = "";
    const value = e.target.value;
    //console.log(value);
    const isNumber = checkNumber(value);
    const valueInt = parseInt(value);
    if (!isNumber) {
      errorTemp = !isNumber;
      errorMsgTemp = "common.vaildNumber";
    }
    if (valueInt < minQuorum) {
      errorTemp = true;
      errorMsgTemp = t("common.quorumMin", {
        minQuorum: minQuorum,
      });
    }
    setError(errorTemp);
    setErrorMsg(errorMsgTemp);
    dispatch(setExecutionItem({quorum: e.target.value}));
  };
  return (
    <div>
      <FormItem label={t("create.execution.quorum")} isRequire error={error} errorMsg={errorMsg}>
        <Input defaultValue={quorum} placeholder="1" onBlurCapture={changQuorum} />
      </FormItem>
      <TimeLock />
      <FormButton classNmae="mt-4" isNext={executionIsNext} />
    </div>
  );
};

export default Executions;
