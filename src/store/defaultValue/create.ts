import {IExecution, IProfile, IStrategies, IVotings} from "@/type/store/create";

export const profileDefaultValue: IProfile = {
  name: "",
  avatar: "https://cdn.stamp.fyi/space-sx/undefined?s=160",
  background: "",
  about: "",
  website: "",
  telegram: "",
  twitter: "",
  discord: "",
};

export const strategiesDefaultValue: IStrategies = {
  tokenAddress: "",
  decimals: "",
  symbol: "",
};

export const executionDefaultValue: IExecution = {
  quorum: "",
  timeDay: "",
  timeHours: "",
  timeMin: "",
};

export const votingsDefaultValue: IVotings = {
  delay: "",
  minDuration: "",
  maxDuration: "",
};
