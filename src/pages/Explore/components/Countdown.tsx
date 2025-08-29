const Countdown = ({time = 0}) => {
  // 格式化时间（小时:分钟:秒）
  const formatTime = (time: number) => {
    if (time <= 0) return "";

    const hours = Math.floor(time / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);

    const pad = (num: number) => (num < 10 ? `0${num}` : num);

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  return <span>{formatTime(time)}</span>;
};

export default Countdown;
