import {IDaoMatadata} from "../metadata";

type IRemoveMetadataIGovernorProject = Omit<IGovernorProject, "metadata">;
export interface IDaoInfo extends IRemoveMetadataIGovernorProject {
  metadata: IDaoMatadata;
}
export interface IGovernorProject {
  id: string;
  currentStrategy: IGovernorStrategy; //当前Governor使用的投票策略
  timelock: IGovernorTimelock;
  metadata: string; //存储头像、banner、twitter之类信息的ipfs
  proposals: IGovernorProposal[]; //Governor发起过的提案
  users: IGovernorUserProject[]; //Governor参与过投票的用户
}
export interface IGovernorUser {
  id: string; //用户地址
  voteHistory: IGovernorVote[]; //用户的投票历史
  proposalHistory: IGovernorProposal[]; //用户的提案历史
  projects: IGovernorUserProject[]; //用户参与过的项目
}

export interface IGovernorUserProject {
  id: string; //userId + "|" + projectId
  gov: IGovernorProject; //对应项目
  user: IGovernorUser; //对应用户
}

export interface IGovernorVote {
  id: string; //proposalId + "|" + voter
  proposal: IGovernorProposal; //投票对应的提案
  voter: IGovernorUser; //投票人
  power: number; //权重
  support: "against" | "agree" | "abstain"; //投票结果：against，agree或abstain
  reason: string; //原因
}
export interface IGovernorStrategy {
  id: string;
  votingDelay: number; //投票开始延迟
  votingPeriod: number; //投票周期
  proposalThreshold: number; //发起提案阈值
  quorumVotes: number; //法定人数
  strategyName: string; //计票策略名称
  strategyAddr: string; //计票策略地址
  strategyReference: string; //计票策略引用地址
}

export interface IGovernorTimelock {
  id: string; //对应project中的timelock地址
  gov: IGovernorProject; // timelock对应的项目
  delay: number;
  transactions: IGovernorTransaction[]; //timelock中所有的交易
}

export interface IGovernorTransaction {
  id: string;
  timelock: IGovernorTimelock; //交易对应的timelock
  target: string; //调用地址
  value: number; //调用value
  signature: string; //调用函数签名（encode前），如balanceOf(address)，若函数签名已经encode在calldata里面，可以不传
  calldata: string; //调用参数（encode后）
  eta: number; //预计可执行时间
  status: string; //交易状态：Canceled，Executed或Queued
  transactionHash: string; //交易执行哈希
}

export interface IGovernorProposal {
  id: string; //proposalId
  gov: IGovernorProject;
  proposer: IGovernorUser; //提案人
  eta: number; //timelock的ETA，为0时代表提案已通过，但是还没有queue到timelock里
  startBlock: number; //提案开始区块
  endBlock: number; //提案结束区块
  agreeVotes: number; //同意票数
  againstVotes: number; //反对票数
  abstainVotes: number; //弃权票数
  status: string; //提案状态
  description: string; //提案描述，如果有多个字段，建议打包成ipfs
  votingDelay: number; //投票开始延迟
  votingPeriod: number; //投票周期
  proposalThreshold: number; //发起提案阈值
  quorumVotes: number; //法定人数
  strategyName: string; //计票策略名称
  strategyReference: string; //计票策略引用地址
  strategyAddr: string; //计票策略地址
  targets: string[]; //调用地址
  values: number[]; // #调用value
  signatures: string[]; //提案执行函数签名（encode前），如balanceOf(address)，若函数签名已经encode在calldata里面，可以不传
  calldatas: string[]; //调用参数（encode后）
  votes: IGovernorVote[];
}
