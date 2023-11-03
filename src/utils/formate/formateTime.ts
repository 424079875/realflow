import dayjs from "dayjs";

export const formateFutureTimeTimeStamp = (day: string, hours: string, min: string) => {
  const now = dayjs();
  const daysToAdd = parseInt(day) || 0;
  const hoursToAdd = parseInt(hours) || 0;
  const minutesToAdd = parseInt(min) || 0;
  //console.log("daysToAdd", daysToAdd);
  //console.log("hoursToAdd", hoursToAdd);
  //console.log("minutesToAdd", minutesToAdd);
  const futureTime = now.add(daysToAdd, "day").add(hoursToAdd, "hour").add(minutesToAdd, "minute");
  //console.log("futureTime", futureTime);
  // return futureTime.valueOf();
  // return Math.floor(futureTime.valueOf() / 1000);
  return futureTime.diff(now, "second");
};

export const timeStampToDate = (timeStamp: string) => {
  const convertedTime = dayjs.unix(parseInt(timeStamp));
  //console.log("convertedTime", convertedTime.format("YYYY-MM-DD HH:mm:ss"));

  return convertedTime.format("YYYY-MM-DD HH:mm:ss");
};

export const convertSeconds = (seconds: number) => {
  if (seconds < 60) {
    return {value: `${seconds}`, unit: `second`};
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    return {value: `${minutes}`, unit: `minute`};
  } else if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600);
    return {value: `${hours}`, unit: `hour`};
  } else {
    const days = Math.floor(seconds / 86400);
    return {value: `${days}`, unit: `day`};
  }
};
