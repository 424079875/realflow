export interface IProfile {
  projectChineseName: string;
  projectEnglishName: string;
  projectSymbol: string;
  projectLogo: string;
  releaseCount: number;
  releaseToken: string;
  releaseAmount: number;
  releaseMinAmount: string;
  releaseMaxAmount: string;
  expectedRevenueEn: string;
  expectedRevenueCn: string;
  releaseStartTime: string;
  releaseEndTime: string;
  projectStartTime: string;
  projectEndTime: string;
  website: string;
  descriptionEn: string;
  descriptionCn: string;
  evidence: string;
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

export interface ICreatingStepItem {
  id: number;
  label: string;
  state: 0 | 1 | 2 | 3; //0:loading   1:waiting 2:success 3:error
  hash: string;
}
