import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

export default (time: string) => {
  const pastTime = dayjs(time);
  return pastTime.fromNow();
};
