import {
  IGraphGovernorProposal,
  IGraphGovernorVoteItem,
  IGraphGovernoreItem,
  IProposalsStatus,
} from "@/type/graph";
import {apollo} from "../index";
import {
  PERPOSALS_ALL_ANY_QUERY,
  PERPOSALS_ALL_CLOSE_QUERY,
  PERPOSALS_ALL_QUERY,
  PERPOSALS_FIRST_THREE_CLOSE_QUERY,
  PERPOSALS_FIRST_THREE_QUERY,
  PERPOSALS_DETAIL_QUERY,
  PERPOSALS_DETAIL_VOTES_QUERY,
  PERPOSALS_ALL_TIMELINE,
} from "./queries";

export const getStatusFirstThreeProposals = async (gov: string, status: IProposalsStatus) => {
  try {
    const {data} = await apollo.query({
      query: PERPOSALS_FIRST_THREE_QUERY,
      variables: {gov, status},
    });
    return (data?.governorProposals as IGraphGovernoreItem[]) || [];
  } catch (err) {
    return [] as IGraphGovernoreItem[];
  }
};

export const getStatusCloseFirstThreeProposals = async (gov: string) => {
  try {
    const {data} = await apollo.query({
      query: PERPOSALS_FIRST_THREE_CLOSE_QUERY,
      variables: {gov},
    });
    return (data?.governorProposals as IGraphGovernoreItem[]) || [];
  } catch (err) {
    return [] as IGraphGovernoreItem[];
  }
};

export const getStatusCloseAllProposals = async (gov: string) => {
  try {
    const {data} = await apollo.query({
      query: PERPOSALS_ALL_CLOSE_QUERY,
      variables: {gov},
    });
    return (data?.governorProposals as IGraphGovernoreItem[]) || [];
  } catch (err) {
    return [] as IGraphGovernoreItem[];
  }
};

export const getStatusAllProposals = async (gov: string, status: IProposalsStatus) => {
  try {
    const {data} = await apollo.query({
      query: PERPOSALS_ALL_QUERY,
      variables: {gov, status},
    });
    return (data?.governorProposals as IGraphGovernoreItem[]) || [];
  } catch (err) {
    return [] as IGraphGovernoreItem[];
  }
};
export const getStatusAllAnyProposals = async (gov?: string, title?: string) => {
  try {
    const {data} = await apollo.query({
      query: gov ? PERPOSALS_ALL_ANY_QUERY : PERPOSALS_ALL_TIMELINE,
      variables: {gov, title},
    });
    return (data?.governorProposals as IGraphGovernoreItem[]) || [];
  } catch (err) {
    return [] as IGraphGovernoreItem[];
  }
};

export const getProposalaDetail = async (proposalsId: string) => {
  try {
    const {data} = await apollo.query({
      query: PERPOSALS_DETAIL_QUERY,
      variables: {
        id: proposalsId,
      },
    });
    return (data?.governorProposal as IGraphGovernorProposal) || {};
  } catch (err) {
    return {} as IGraphGovernorProposal;
  }
};

export const getProposalsVotes = async (proposalsId: string) => {
  try {
    const {data} = await apollo.query({
      query: PERPOSALS_DETAIL_VOTES_QUERY,
      variables: {
        id: proposalsId,
      },
    });
    return (data?.governorVotes as IGraphGovernorVoteItem[]) || [];
  } catch (err) {
    return [] as IGraphGovernorVoteItem[];
  }
};
