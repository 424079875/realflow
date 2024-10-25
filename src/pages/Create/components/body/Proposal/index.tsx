import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProposal} from "@/store/module/create";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";
import checkNumber from "@/utils/checkNumber";
import {useRef, useState} from "react";
import TimeLock from "../TimeLockInput";
import {setExecutionItem} from "@/store/module/create";

const minQuorum = import.meta.env.VITE_MIN_QUORUM;

const minThreshold = import.meta.env.VITE_MIN_THRESHOLD;

const Proposal = () => {
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const {proposalIsNext} = useIsNext();
  const [error, setError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const minMessage = useRef<boolean>(false);
  const proposal = useAppSelector((state) => state.create.proposal);
  const changeProposal = (e: React.FocusEvent<HTMLInputElement>) => {
    let errorTemp = false;
    let errorMsgTemp = "";
    const value = e.target.value;
    //console.log(value);
    const isNumber = checkNumber(value);
    const valueInt = parseInt(value);
    if (!isNumber) {
      errorTemp = !isNumber;
      errorMsgTemp = t("common.vaildNumber");
    }
    if (valueInt < minThreshold) {
      errorTemp = true;
      minMessage.current = true;
      errorMsgTemp = t("common.thresholdMin", {
        minThreshold: minThreshold,
      });
    } else {
      minMessage.current = false;
    }
    setError(errorTemp);
    setErrorMsg(errorMsgTemp);
    !errorTemp && dispatch(setProposal(e.target.value));
  };

  const [quorumError, setQuorumError] = useState<boolean>(false);
  const [quorumErrorMsg, setQuorumErrorMsg] = useState<string>("");
  const quorum = useAppSelector((state) => state.create.execution.quorum);
  const {executionIsNext} = useIsNext();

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
    setQuorumError(errorTemp);
    setQuorumErrorMsg(errorMsgTemp);
    dispatch(setExecutionItem({quorum: e.target.value}));
  };
  return (
    <div>
      <FormItem
        label={t("create.proposal.threshold")}
        isRequire
        isTranslation={minMessage.current}
        error={error}
        errorMsg={errorMsg}
        tipText={"create.proposal.thresholdTip"}
      >
        <Input
          error={error}
          defaultValue={proposal === "0" ? "" : proposal.toString()}
          placeholder="1"
          onChange={changeProposal}
        />
      </FormItem>
      <FormItem
        label={t("create.execution.quorum")}
        isRequire
        error={quorumError}
        errorMsg={quorumErrorMsg}
        tipText={"create.execution.quorumTip"}
      >
        <Input defaultValue={quorum} placeholder="1" error={quorumError} onChange={changQuorum} />
      </FormItem>
      <TimeLock />
      <FormButton
        classNmae="mt-14"
        isNext={proposalIsNext && executionIsNext}
        disabled={!proposalIsNext || !executionIsNext}
      />
    </div>
  );
};

export default Proposal;
