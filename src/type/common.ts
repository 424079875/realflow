export type IChain = 1 | 5 | 20201022 | 123456;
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
