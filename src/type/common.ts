export type IChain = 8567 | 20201022 | 123456 | 20240727 | 140705;
export interface IExecution {
  method: string;
  value: string;
  to: string;
  from: string;
}
export interface IDraftItem {
  dao: string;
  draftId: string;
  body: string;
  discussion: string;
  execution: IExecution[];
  title: "123123123123123123123123123123";
}

export interface IAddress {
  address: string;
  label: string;
}

export interface IChainInfo {
  name: string;
  chainId: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  symbol: string;
  weth: string;
  scan: string;
}

export interface IToken {
  id: number;
  decimals: number;
  imageUrl: string;
  address: string;
  createdAt: string;
  name: string;
  symbol: string;
  totalSupply: string;
  updatedAt: string;
}
