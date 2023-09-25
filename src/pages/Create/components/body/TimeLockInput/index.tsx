import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import useTimeLock from "@/pages/Create/hook/useTimeLock";
import {useAppSelector} from "@/store/hook";
import classNames from "classnames";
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
      <span className={error ? " text-error" : ""}>{t("create.execution.timelockDelay")}</span>
      <div
        className={classNames(
          "flex border bg-border-color rounded-lg mt-1",
          error ? " border-border-error text-error" : "",
        )}
      >
        <div className={error ? "border-r border-border-error" : ""}>
          <FormItem className="!mb-0" label={t("create.execution.days")}>
            <Input
              placeholder="0"
              defaultValue={timeDay}
              // onBlurCapture={() => checkTime()}
              onChange={(e) => changeTime("timeDay", e.target.value)}
            />
          </FormItem>
        </div>
        <div className={error ? "border-r border-border-error" : ""}>
          <FormItem className="!mb-0" label={t("create.execution.hours")}>
            <Input
              placeholder="0"
              defaultValue={timeHours}
              // onBlurCapture={() => checkTime()}
              onChange={(e) => changeTime("timeHours", e.target.value)}
            />
          </FormItem>
        </div>
        <div>
          <FormItem className="!mb-0" label={t("create.execution.min")}>
            <Input
              placeholder="0"
              defaultValue={timeMin}
              // onBlurCapture={() => checkTime()}
              onChange={(e) => changeTime("timeMin", e.target.value)}
            />
          </FormItem>
        </div>
      </div>
      {error && <span className="block pt-1 text-error">{t(errorMsg)}</span>}
    </div>
  );
};

export default TimeLock;
