import {IToken} from "../common";

export interface IOrder {
  createdAt: string;
  price: string;
  amount: string;
  AssetTokenAddress: string;
  userAddress: string;
  status: number;
  releaseToken: IToken;
  releaseID: string;
  tokenInfo: IToken;
  value: string;
  id: string;
  orderType: number;
}
