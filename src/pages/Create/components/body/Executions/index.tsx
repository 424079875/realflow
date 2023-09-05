import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setExecutionItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";
import TimeLock from "../TimeLockInput";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";

const Executions = () => {
  const dispatch = useAppDispatch();
  const {executionIsNext} = useIsNext();
  const {t} = useTranslation();
  const quorum = useAppSelector((state) => state.create.execution.quorum);
  const changQuorum = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setExecutionItem({quorum: e.target.value}));
  };
  return (
    <div>
      <FormItem label={t("create.execution.quorum")}>
        <Input defaultValue={quorum} placeholder="1" onBlurCapture={changQuorum} />
      </FormItem>
      <TimeLock />
      <FormButton classNmae="mt-4" isNext={executionIsNext} />
    </div>
  );
};

export default Executions;
