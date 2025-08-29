import {IToken} from "../common";

export interface IExplore {
  releaseID: string;
  projectSymbol: string;
  projectLogo: string;
  releasePrice: string;
  releaseAmount: string;
  currentReleaseAmount: string;
  expectedRevenueEn: string;
  expectedRevenueCn: string;
  status: number;
  priceUnit: number;
  releaseAssetUnit: number;
  releaseToken: IToken;
}
