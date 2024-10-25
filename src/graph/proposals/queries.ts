import gql from "graphql-tag";

// get curent governor proposals first three
export const PERPOSALS_FIRST_THREE_QUERY = gql`
  query MyQuery($gov: String, $status: String) {
    governorProposals(where: {gov: $gov, status: $status}, first: 3) {
      id
      description
      status
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      createTimestamp
      proposer {
        id
      }
      gov {
        id
      }
    }
  }
`;
export const PERPOSALS_FIRST_THREE_CLOSE_QUERY = gql`
  query MyQuery($gov: String, $status: [String!]) {
    governorProposals(
      where: {
        gov: $gov
        status_in: ["Canceled", "Defeated", "Succeeded", "Queued", "Expired", "Executed"]
      }
      first: 3
    ) {
      id
      description
      status
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      createTimestamp
      proposer {
        id
      }
      gov {
        id
      }
    }
  }
`;
export const PERPOSALS_ALL_CLOSE_QUERY = gql`
  query MyQuery($gov: String, $status: [String!]) {
    governorProposals(
      where: {
        gov: $gov
        status_in: ["Canceled", "Defeated", "Succeeded", "Queued", "Expired", "Executed"]
      }
    ) {
      id
      description
      status
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      createTimestamp
      proposer {
        id
      }
      gov {
        id
      }
    }
  }
`;
export const PERPOSALS_ALL_QUERY = gql`
  query MyQuery($gov: String, $status: String) {
    governorProposals(where: {gov: $gov, status: $status}) {
      id
      description
      status
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      createTimestamp
      proposer {
        id
      }
      gov {
        id
      }
    }
  }
`;

export const PERPOSALS_ALL_ANY_QUERY = gql`
  query MyQuery($gov: String, $status: String, $title: String) {
    governorProposals(
      orderBy: createTimestamp
      orderDirection: desc
      where: {gov: $gov, title_contains: $title}
    ) {
      id
      description
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      strategyReference
      createTimestamp
      proposer {
        id
      }
      gov {
        id
      }
    }
  }
`;

export const PERPOSALS_ALL_TIMELINE = gql`
  query MyQuery($title: String) {
    governorProposals(
      orderBy: createTimestamp
      orderDirection: desc
      where: {title_contains: $title}
    ) {
      id
      description
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      strategyReference
      createTimestamp
      proposer {
        id
      }
      gov {
        id
      }
    }
  }
`;

// get proposals detail
export const PERPOSALS_DETAIL_QUERY = gql`
  query MyQuery($id: ID = String) {
    governorProposal(id: $id) {
      id
      description
      status
      eta
      agreeVotes
      againstVotes
      abstainVotes
      quorumVotes
      createTimestamp
      strategyReference
      startBlock
      calldatas
      targets
      values
      endBlock
      votingDelay
      proposer {
        id
      }
    }
  }
`;

export const PERPOSALS_DETAIL_VOTES_QUERY = gql`
  query MyQuery($id: ID = String) {
    governorVotes(orderBy: power, orderDirection: desc, where: {proposal: $id}) {
      id
      proposal
      voter {
        id
      }
      power
      support
      reason
    }
  }
`;
