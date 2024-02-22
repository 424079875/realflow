import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setExecutionItem} from "@/store/module/create";
import {IExecution} from "@/type/store/create";
import {calculateTotalSeconds} from "@/utils/formate/formateNumber";
import {convertSeconds} from "@/utils/formate/formateTime";
import {useCallback, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
type IType = "timeDay" | "timeHours" | "timeMin";
type ITimeObject = Omit<IExecution, "quorum">;
const minSecond = import.meta.env.VITE_MIN_TIMELOCK_SECOND;
const maxSecond = import.meta.env.VITE_MAX_TIMELOCK_SECOND;
function useTimeLock() {
  const {t} = useTranslation();
  const [error, setError] = useState<boolean>(false);
  const [isCalcError, setIsCalcError] = useState<boolean>(false);
  const [isFirstCheck, setIsFirstCheck] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>("common.require");
  const timeDay = useAppSelector((state) => state.create.execution.timeDay);
  const timeHours = useAppSelector((state) => state.create.execution.timeHours);
  const timeMin = useAppSelector((state) => state.create.execution.timeMin);
  const dispatch = useAppDispatch();
  useEffect(() => {
    console.log("useEffect", timeDay);
    console.log("minSecond", minSecond);
    console.log("maxSecond", maxSecond);

    if (!isFirstCheck) {
      !isCalcError && checkTime();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeDay, timeHours, timeMin, isCalcError, isFirstCheck]);
  const changeTime = (type: IType, value: string) => {
    setIsFirstCheck(false);
    const newValue = parseInt(value, 10);
    console.log("newValue", newValue);
    if (isNaN(newValue)) {
      dispatch(setExecutionItem({[type]: ""}));
      return;
    }
    const isCalc = calcTime(type, newValue);
    setIsCalcError(!isCalc);
  };
  const calcTime = (type: IType, newValue: number) => {
    let isCalc = true;
    let timeObject = {timeDay, timeHours, timeMin, [type]: newValue};
    if (type === "timeMin") {
      timeObject = clacnMin(timeObject);
    }
    if (type === "timeHours") {
      timeObject = clacHourse(timeObject);
    }
    console.log("timeObject", timeObject);
    const totalSecond = calculateTotalSeconds(
      timeObject.timeDay,
      timeObject.timeHours,
      timeObject.timeMin,
    );
    console.log("totalSecond", totalSecond);
    if (totalSecond < minSecond) {
      console.log("<2");
      setError(true);

      const r = convertSeconds(minSecond);
      setErrorMsg(
        t("common.timeDelyMin", {
          minTime: r.value,
        }) +
          " " +
          t("common." + r.unit),
      );
      isCalc = false;
    }
    if (totalSecond > maxSecond) {
      setError(true);

      const r = convertSeconds(maxSecond);
      setErrorMsg(
        t("common.timeDelyMax", {
          maxTime: r.value,
        }) +
          " " +
          t("common." + r.unit),
      );
      isCalc = false;
    }
    dispatch(setExecutionItem({...timeObject}));
    dispatch(setExecutionItem({[type]: newValue}));
    console.log("timeObject22", timeObject);
    return isCalc;
  };
  const clacnMin = useCallback((timeObject: ITimeObject) => {
    const currentHour = parseInt(timeObject.timeHours, 10) || 0;
    const currentDay = parseInt(timeObject.timeDay, 10) || 0;
    const currentMin = parseInt(timeObject.timeMin, 10) || 0;
    const minutesToAdd = Math.floor(currentMin / 60);
    const remainingSeconds = currentMin % 60;
    const newHourse = currentHour + minutesToAdd;
    const tempDay = Math.floor(newHourse / 24);
    const remainingHours = newHourse % 24;
    const newDay = currentDay + tempDay;
    return {
      timeMin: remainingSeconds.toString(),
      timeDay: newDay.toString(),
      timeHours: remainingHours.toString(),
    };
  }, []);
  const clacHourse = useCallback(
    (timeObject: ITimeObject) => {
      const currentHour = parseInt(timeObject.timeHours, 10) || 0;
      const currentDay = parseInt(timeObject.timeDay, 10) || 0;
      const tempDay = Math.floor(currentHour / 24);
      const remainingHours = currentHour % 24;
      const newDay = currentDay + tempDay;
      return {
        timeMin: timeMin,
        timeDay: newDay.toString(),
        timeHours: remainingHours.toString(),
      };
    },
    [timeMin],
  );
  const parseTime = useCallback(() => {
    const currentHour = parseInt(timeHours, 10) || 0;
    const currentDay = parseInt(timeDay, 10) || 0;
    const currentMin = parseInt(timeMin, 10) || 0;
    return {
      currentHour,
      currentDay,
      currentMin,
    };
  }, [timeDay, timeHours, timeMin]);
  const checkTime = () => {
    console.log("checkTime", timeDay);
    const currentHour = parseInt(timeHours, 10) || 0;
    const currentDay = parseInt(timeDay, 10) || 0;
    const currentMin = parseInt(timeMin, 10) || 0;
    console.log("timeDay", timeDay);
    const isAllZero = currentHour === 0 && currentDay === 0 && currentMin === 0;
    console.log("isAllZero", isAllZero);
    setError(isAllZero);
    setErrorMsg("common.require");
  };
  return {
    error,
    errorMsg,
    changeTime,
    checkTime,
    parseTime,
  };
}

export default useTimeLock;
