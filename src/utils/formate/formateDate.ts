import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

export default (time: string) => {
  const pastTime = dayjs(time);
  return pastTime.fromNow();
};

export const formattedTime = (time: string, format?: string) => {
  const givenTime = dayjs(time, {format: "YYYY-MM-DD HH:mm"});
  return givenTime.format(format ?? "YYYY-MM-DD HH:mm");
};
export const formattedTimeDiff = (time: string, format?: string) => {
  const givenTime = dayjs(time, {format: "YYYY-MM-DD HH:mm"});
  if (format) {
    return givenTime.format(format);
  }
  const currentTime = dayjs();
  const diffMinutes = currentTime.diff(givenTime, "minute");
  const diffHours = currentTime.diff(givenTime, "hour");
  const diffDays = currentTime.diff(givenTime, "day");
  let formattedTimeDiff: {value: string; unit: string};
  if (diffMinutes < 60) {
    formattedTimeDiff = {value: `${diffMinutes}`, unit: "minute"};
  } else if (diffHours < 24) {
    formattedTimeDiff = {value: `${diffHours}`, unit: "hour"};
  } else if (diffDays < 30) {
    formattedTimeDiff = {value: `${diffDays}`, unit: "day"};
  } else {
    formattedTimeDiff = {value: givenTime.format("MMMM D[th]"), unit: ""};
  }
  return formattedTimeDiff;
};

export const formatSeconds = (inputSeconds: string) => {
  let seconds = parseInt(inputSeconds, 10);
  const days = Math.floor(seconds / (24 * 3600));
  seconds %= 24 * 3600;

  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;

  const minutes = Math.floor(seconds / 60);

  return {
    days,
    hours,
    minutes,
  };
};
