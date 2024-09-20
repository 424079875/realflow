import gql from "graphql-tag";

export const EXPOLRE_QUERY = gql`
  query ($first: Int!, $skip: Int!) {
    governorProjects(first: $first, skip: $skip) {
      id
      metadata
      proposals {
        id
      }
      votes
    }
  }
`;

export const EXPOLRE_QUERY_BY_ID = gql`
  query ($first: Int!, $skip: Int!, $id: String!) {
    governorProjects(first: $first, skip: $skip) {
      id
      metadata
      proposals {
        id
      }
      votes
    }
  }
`;

export const GOVERNOR_OVWEVIEW = gql`
  query ($id: ID = String) {
    governorProject(id: $id) {
      id
      hash
      metadata
      votes
      proposals {
        id
      }
      currentStrategy {
        id
        strategyReference
        strategyAddr
        proposalThreshold
        quorumVotes
        votingDelay
        votingPeriod
      }
      timelock {
        id
        delay
      }
    }
  }
`;

export const GOVERNOR_OVWEVIEW_BY_HASH = gql`
  query ($hash: String) {
    governorProjects(where: {hash: $hash}) {
      id
      hash
      metadata
      votes
      proposals {
        id
      }
      currentStrategy {
        id
        strategyReference
        strategyAddr
        proposalThreshold
        quorumVotes
        votingDelay
        votingPeriod
      }
      timelock {
        id
        delay
      }
    }
  }
`;

export const MY_SAPCE_QUERY = gql`
  query MyQuery($id: ID = String) {
    governorUser(id: $id) {
      projects {
        gov {
          id
          metadata
          proposals {
            id
          }
          votes
        }
      }
    }
  }
`;

export const DAO_LIST_NAME_SEARCH = gql`
  query ($first: Int!, $skip: Int!, $name: String) {
    governorProjects(first: $first, skip: $skip, where: {name_contains: $name}) {
      id
      hash
      metadata
      proposals {
        id
      }
      votes
    }
  }
`;
