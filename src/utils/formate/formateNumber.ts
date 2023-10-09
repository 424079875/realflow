import {IChain} from "@/type/common";
import {chainInfo} from "../constants/global";

export const formatNumber = (number: number | string, type: "separator" | "symbol") => {
  let num = number;
  if (typeof num === "string") {
    num = Number(num);
  }
  if (isNaN(num)) {
    return 0;
  }
  if (num >= Math.pow(10, 6)) {
    return (num / Math.pow(10, 6)).toFixed(0).toLocaleString() + "M";
  }
  num = Number(num.toFixed(4));
  if (num < 1000) return num;
  if (type === "separator") {
    return num.toLocaleString();
  }
  if (type === "symbol") {
    return Math.round(num / 100) / 10 + "K";
  }
};

export const formatPercentage = (number: number | string) => {
  const point = Number(number);
  if (point === 0 || isNaN(point)) {
    return "0%";
  }
  let str = Number(point * 100).toFixed(2);
  str += "%";
  return str;
};

//add thousands separator
export const addThousandSeparator = (num: string): string => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const formatePrice = (price: number | string, hasSign = true) => {
  return `${hasSign ? "$" : ""}${addThousandSeparator(String(price))}`;
};

export const formatePriceWithCurrency = (price: number | string, chain: IChain) => {
  if (price) {
    return `${parseFloat(price.toString()).toFixed(2)} ${chainInfo[chain].symbol}`;
  }
  return `0 ${chainInfo[chain].symbol}`;
};
export const reductionCurrencyPrice = (price: number | string) => {
  if (price) {
    return price.toString().split(" ")[0];
  }
  return "0";
};
export const formateTwoDecimal = (price: number | string) => {
  return parseFloat(price.toString()).toFixed(2);
};

export const calculateTotalSeconds = (
  timeDay: string | number,
  timeHours: string | number,
  timeMin: string | number,
): number => {
  const numericTimeDay = timeDay === "" ? 0 : +timeDay;
  const numericTimeHours = timeHours === "" ? 0 : +timeHours;
  const numericTimeMin = timeMin === "" ? 0 : +timeMin;

  if (isNaN(numericTimeDay) || isNaN(numericTimeHours) || isNaN(numericTimeMin)) {
    return 0;
  }

  const secondsPerMinute = 60;
  const minutesPerHour = 60;
  const hoursPerDay = 24;

  const secondsInMinutes = numericTimeMin * secondsPerMinute;
  const secondsInHours = numericTimeHours * minutesPerHour * secondsPerMinute;
  const secondsInDays = numericTimeDay * hoursPerDay * minutesPerHour * secondsPerMinute;

  const totalSeconds = secondsInMinutes + secondsInHours + secondsInDays;

  return totalSeconds;
};
