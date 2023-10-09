import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProposal} from "@/store/module/create";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";
import checkNumber from "@/utils/checkNumber";
import {useRef, useState} from "react";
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
      errorMsgTemp = "common.vaildNumber";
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
    !errorTemp && dispatch(setProposal(valueInt));
  };
  return (
    <div>
      <FormItem
        label={t("create.proposal.threshold")}
        isRequire
        isTranslation={minMessage.current}
        error={error}
        errorMsg={errorMsg}
      >
        <Input
          defaultValue={proposal === 0 ? "" : proposal.toString()}
          placeholder="1"
          onBlurCapture={changeProposal}
        />
      </FormItem>
      <FormButton isNext={proposalIsNext} />
    </div>
  );
};

export default Proposal;
