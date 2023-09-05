import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setVotingItem} from "@/store/module/create";
import {IVotings} from "@/type/store/create";
import checkNumber from "@/utils/checkNumber";
import {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
type IType = keyof IVotings;
type ICheckObj = Record<IType, boolean>;
const Voting = () => {
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const [errors, setErrors] = useState<ICheckObj>({
    delay: false,
    maxDuration: false,
    minDuration: false,
  });
  const votings = useAppSelector((state) => state.create.voting);
  const errorMessage = t("common.vaildNumber");
  const isNext = useMemo(() => {
    return !(errors.delay && errors.maxDuration && errors.minDuration);
  }, [errors]);

  const changeValue = (type: IType, e: React.FocusEvent<HTMLInputElement>) => {
    console.log(type, e.target.value);
    const value = e.target.value;
    dispatch(setVotingItem({[type]: e.target.value}));
    const isNumber = checkNumber(value);
    setErrors({...errors, [type]: !isNumber});
  };
  return (
    <div>
      <FormItem error={errors["delay"]} label={t("create.voting.delay")} errorMsg={errorMessage}>
        <Input defaultValue={votings.delay} onBlurCapture={(e) => changeValue("delay", e)} />
      </FormItem>
      <FormItem
        error={errors["minDuration"]}
        label={t("create.voting.minDuration")}
        errorMsg={errorMessage}
      >
        <Input
          defaultValue={votings.minDuration}
          onBlurCapture={(e) => changeValue("minDuration", e)}
        />
      </FormItem>
      <FormItem
        error={errors["maxDuration"]}
        label={t("create.voting.maxDuration")}
        errorMsg={errorMessage}
      >
        <Input
          defaultValue={votings.maxDuration}
          onBlurCapture={(e) => changeValue("maxDuration", e)}
        />
      </FormItem>
      <FormButton isNext={isNext} />
    </div>
  );
};

export default Voting;
