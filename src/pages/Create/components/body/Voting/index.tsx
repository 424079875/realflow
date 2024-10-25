import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setVotingItem} from "@/store/module/create";
import {IVotings} from "@/type/store/create";
import checkNumber from "@/utils/checkNumber";
import {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import {convertSeconds} from "@/utils/formate/formateTime";
type IType = keyof IVotings;
type ICheckObj = Record<IType, boolean>;
const minDuration = import.meta.env.VITE_MIN_DURATION;
const maxDuration = import.meta.env.VITE_MAX_DURATION;
const Voting = () => {
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const [isRangeError, setIsRangeError] = useState<boolean>(false);
  const [errors, setErrors] = useState<ICheckObj>({
    delay: false,
    maxDuration: false,
    minDuration: false,
  });
  const votings = useAppSelector((state) => state.create.voting);
  const errorMessage = t("common.vaildNumber");
  const rangeErrorMessage = t("create.voting.range", {
    minDuration: minDuration,
    maxDuration: maxDuration,
  });
  const isErros = useMemo(() => {
    //console.log(errors);
    //console.log(errors.delay && errors.maxDuration && errors.minDuration);
    return (
      votings.delay.length > 0 &&
      votings.maxDuration.length > 0 &&
      !errors.delay &&
      !errors.minDuration &&
      !isRangeError
    );
  }, [errors, isRangeError, votings.delay, votings.maxDuration]);

  const changeValue = (type: IType, e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(type, e.target.value);
    const value = e.target.value;
    const isNumber = checkNumber(value);
    setErrors({...errors, [type]: !isNumber});
    if (isNumber) {
      dispatch(setVotingItem({[type]: e.target.value}));
      if (type === "maxDuration") {
        const valueInter = parseInt(value);
        console.log("maxDuration", maxDuration);
        console.log("minDuration", minDuration);
        setErrors({...errors, [type]: valueInter > maxDuration || valueInter < minDuration});
        setIsRangeError(valueInter > maxDuration || valueInter < minDuration);
      }
    }
  };
  return (
    <div>
      <FormItem
        className={errors["delay"] || !votings.delay ? "" : "!mb-0"}
        error={errors["delay"]}
        label={t("create.voting.delay")}
        errorMsg={errorMessage}
        isRequire
        tipText="create.voting.delayTip"
      >
        <Input
          defaultValue={votings.delay}
          error={errors["delay"]}
          onChange={(e) => changeValue("delay", e)}
        />
      </FormItem>
      {!errors["delay"] && votings.delay && (
        <div className="pb-4 pt-1 text-sm">
          {t("create.voting.time", {
            time: (() => {
              const r = convertSeconds(parseInt(votings.delay) * 5);
              const result = `${r.value} ${t("common." + r.unit)}`;
              return result;
            })(),
          })}
        </div>
      )}
      {/* <FormItem
        className={errors["minDuration"] || !votings.minDuration ? "" : "!mb-0"}
        error={errors["minDuration"]}
        label={t("create.voting.minDuration")}
        errorMsg={errorMessage}
      >
        <Input
          defaultValue={votings.minDuration}
          onBlurCapture={(e) => changeValue("minDuration", e)}
        />
      </FormItem>
      {!errors["minDuration"] && votings.minDuration && (
        <div className="pb-4 pt-1 text-sm">
          {t("create.voting.time", {
            time: convertSeconds(parseInt(votings.minDuration) * 5),
          })}
        </div>
      )} */}
      <FormItem
        className={errors["maxDuration"] || !votings.maxDuration ? "" : "!mb-0"}
        error={errors["maxDuration"]}
        label={t("create.voting.maxDuration")}
        errorMsg={isRangeError ? rangeErrorMessage : errorMessage}
        isRequire
        tipText="create.voting.maxDurationTip"
      >
        <Input
          defaultValue={votings.maxDuration}
          error={errors["maxDuration"]}
          onChange={(e) => changeValue("maxDuration", e)}
        />
      </FormItem>
      {!errors["maxDuration"] && votings.maxDuration && (
        <div className="pb-4 pt-1 text-sm">
          {t("create.voting.time", {
            time: (() => {
              const r = convertSeconds(parseInt(votings.maxDuration) * 5);
              const result = `${r.value} ${t("common." + r.unit)}`;
              return result;
            })(),
          })}
        </div>
      )}
      <FormButton isNext={isErros} />
    </div>
  );
};

export default Voting;
