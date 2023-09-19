import {ICreatingStepItem, IExecution, IProfile, IStrategies, IVotings} from "@/type/store/create";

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

export const creatingStepDefaultValue: ICreatingStepItem[] = [
  {
    id: 1,
    label: "create.creating.step1",
    state: 0,
    hash: "",
  },
  {
    id: 2,
    label: "create.creating.step2",
    state: 1,
    hash: "",
  },
  {
    id: 3,
    label: "create.creating.step3",
    state: 1,
    hash: "",
  },
];
