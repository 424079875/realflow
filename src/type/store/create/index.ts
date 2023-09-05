export interface IProfile {
  name: string;
  avatar: string;
  background: string;
  about: string;
  website: string;
  twitter: string;
  discord: string;
  telegram: string;
}

export interface IStrategies {
  tokenAddress: string;
  decimals: string;
  symbol: string;
}

export interface IExecution {
  quorum: string;
  timeDay: string;
  timeHours: string;
  timeMin: string;
}

export interface IVotings {
  delay: string;
  minDuration: string;
  maxDuration: string;
}
