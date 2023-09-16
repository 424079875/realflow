import useEnv from "@/Hook/common/useEnv";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setExecutionItem} from "@/store/module/create";
import {IExecution} from "@/type/store/create";
import {useCallback, useState} from "react";
type IType = "timeDay" | "timeHours" | "timeMin";
type ITimeObject = Omit<IExecution, "quorum">;
function useTimeLock() {
  const env = useEnv();
  const [error, setError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("common.require");
  const timeDay = useAppSelector((state) => state.create.execution.timeDay);
  const timeHours = useAppSelector((state) => state.create.execution.timeHours);
  const timeMin = useAppSelector((state) => state.create.execution.timeMin);
  const dispatch = useAppDispatch();

  const changeTime = (type: IType, value: string) => {
    const newValue = parseInt(value, 10);
    if (isNaN(newValue)) {
      dispatch(setExecutionItem({[type]: ""}));
      return;
    }
    calcTime(type, newValue);
    checkTime();
  };
  const calcTime = (type: IType, newValue: number) => {
    let timeObject = {timeDay, timeHours, timeMin, [type]: newValue};
    if (type === "timeMin") {
      timeObject = clacnMin(timeObject);
    }
    if (type === "timeHours") {
      timeObject = clacHourse(timeObject);
    }
    //console.log("timeObject", timeObject);
    if (parseInt(timeObject.timeDay) < 2 && env !== "dev") {
      setError(true);
      setErrorMsg("common.timeDelyMin");
    }
    if (parseInt(timeObject.timeDay) > 30 && env !== "dev") {
      setError(true);
      setErrorMsg("common.timeDelyMax");
    }
    dispatch(setExecutionItem({...timeObject}));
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
  const checkTime = useCallback(() => {
    const {currentDay, currentHour, currentMin} = parseTime();
    const isAllZero = currentHour === 0 && currentDay === 0 && currentMin === 0;
    //console.log("isAllZero", isAllZero);
    setError(isAllZero);
    setErrorMsg("common.require");
  }, [parseTime]);
  return {
    error,
    errorMsg,
    changeTime,
    checkTime,
    parseTime,
  };
}

export default useTimeLock;
