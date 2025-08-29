import {IToken} from "../common";

export interface ITrade {
  createdAt: string;
  name: string;
  logo: string;
  price: string;
  amount: string;
  seller: string;
  status: number;
  releaseToken: IToken;
  releaseID: string;
  orderId: string;
  tokenInfo: IToken;
  soldAmount: string;
}
