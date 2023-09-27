import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

export default (time: string) => {
  const pastTime = dayjs(time);
  return pastTime.fromNow();
};

export const formattedTimeDiff = (time: string) => {
  const givenTime = dayjs(time, {format: "YYYY-MM-DD HH:mm"});
  const currentTime = dayjs();
  const diffMinutes = currentTime.diff(givenTime, "minute");
  const diffHours = currentTime.diff(givenTime, "hour");
  const diffDays = currentTime.diff(givenTime, "day");
  let formattedTimeDiff;
  if (diffMinutes < 60) {
    formattedTimeDiff = `${diffMinutes}m ago`;
  } else if (diffHours < 24) {
    formattedTimeDiff = `${diffHours}h ago`;
  } else if (diffDays < 30) {
    formattedTimeDiff = `${diffDays}d ago`;
  } else {
    formattedTimeDiff = givenTime.format("MMMM D[th]");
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
