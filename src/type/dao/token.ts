export default interface IToken {
  balance: string;
  contractAddress: string;
  decimals: string;
  name: string;
  symbol: string;
  type: string;
}

export interface ResultItem {
  balance: string;
  contractAddress: string;
  decimals: string;
  name: string;
  symbol: string;
  type: "ERC-20" | "ERC-721" | "ERC-1155";
}

export interface IGetTokenList {
  message: string;
  result: ResultItem[];
  status: string;
}
