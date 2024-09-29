import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import useTimeLock from "@/pages/Create/hook/useTimeLock";
import {useAppSelector} from "@/store/hook";
import {useEffect} from "react";
import {useTranslation} from "react-i18next";
const TimeLock = () => {
  const {t} = useTranslation();
  const {error, errorMsg, changeTime} = useTimeLock();
  const timeDay = useAppSelector((state) => state.create.execution.timeDay);
  const timeHours = useAppSelector((state) => state.create.execution.timeHours);
  const timeMin = useAppSelector((state) => state.create.execution.timeMin);
  useEffect(() => {
    console.log("page error", error);
  }, [error]);
  useEffect(() => {
    console.log("page error errorMsg", errorMsg);
  }, [errorMsg]);
  return (
    <div>
      <FormItem
        className="mb-0"
        label="create.execution.timelockDelay"
        isRequire
        tipText={"create.execution.timelockDelayTip"}
      />
      {/* <span className={`text-xs`}>{t("create.execution.timelockDelay")} *</span> */}
      <div className="flex">
        <FormItem className="!mb-0 mr-3">
          <Input
            placeholder="0"
            defaultValue={timeDay}
            error={error}
            unit={t("create.execution.days")}
            onChange={(e) => changeTime("timeDay", e.target.value)}
          />
        </FormItem>
        <FormItem className="!mb-0 mr-3">
          <Input
            placeholder="0"
            defaultValue={timeHours}
            error={error}
            unit={t("create.execution.hours")}
            onChange={(e) => changeTime("timeHours", e.target.value)}
          />
        </FormItem>
        <FormItem className="!mb-0">
          <Input
            placeholder="0"
            defaultValue={timeMin}
            error={error}
            unit={t("create.execution.min")}
            onChange={(e) => changeTime("timeMin", e.target.value)}
          />
        </FormItem>
      </div>
      {error && <span className="block pt-1 text-error">{t(errorMsg)}</span>}
    </div>
  );
};

export default TimeLock;
