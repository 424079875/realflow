export type IPaginationOpts = {limit: number; skip?: number};
export type IExploreParams = {limit: number; skip?: number; name?: string};

export interface IIExploreItem {
  id: string;
  hash: string;
  metadata: string;
  proposals: {id: string}[];
  votes: string;
  currentStrategy: {
    id: string;
    strategyReference: string;
    strategyAddr: string;
    proposalThreshold: string;
    quorumVotes: string;
    votingDelay: string;
    votingPeriod: string;
  };
  timelock: {
    id: string;
    delay: string;
  };
}

export interface IGraphGovernoreItem {
  id: string;
  description: string;
  status: string;
  createTimestamp: string;
  strategyReference: string;
  abstainVotes: string;
  quorumVotes: string;
  againstVotes: string;
  agreeVotes: string;
  startBlock: string;
  eta: string;
  endBlock: string;
  votingDelay: string;
  symbol: string;
  proposer: {
    id: string;
  };
  gov: {
    id: string;
  };
}

export type IProposalsStatus =
  | "Pending"
  | "Active"
  | "Canceled"
  | "Defeated"
  | "Succeeded"
  | "Queued"
  | "Expired"
  | "Executed";

export interface IProjectsItem {
  gov: IIExploreItem;
}

interface GovernorUser {
  projects: IProjectsItem[];
}

export interface IGraphMyspace {
  governorUser: GovernorUser;
}

export interface IGraphGovernorProposal extends IGraphGovernoreItem {
  calldatas: string[];
  targets: string[];
  values: string[];
  strategyReference: string;
}

export interface IGraphGovernorVoteItem {
  id: string;
  proposal: string;
  voter: {
    id: string;
  };
  power: string;
  support: string;
  reason: string;
}
