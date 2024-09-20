import {IExploreParams, IIExploreItem, IProjectsItem} from "@/type/graph";
import {ApolloClient, InMemoryCache} from "@apollo/client/core";
import {
  DAO_LIST_NAME_SEARCH,
  EXPOLRE_QUERY,
  GOVERNOR_OVWEVIEW,
  GOVERNOR_OVWEVIEW_BY_HASH,
  MY_SAPCE_QUERY,
} from "./queries";
//
const baseUrl = import.meta.env.VITE_GRAPH_BASE_URL;
export const apollo = new ApolloClient({
  // uri: "https://gql.pegotest.net/subgraphs/name/hotpot",
  // uri: "http://3.1.204.85:8000/subgraphs/name/snappoll/graphql",
  uri: baseUrl,
  cache: new InMemoryCache({
    addTypename: false,
  }),
  // defaultOptions: {
  //   query: {
  //     fetchPolicy: "no-cache",
  //   },
  // },
});
// get explore list
export const getExploreNoSearch = async (
  limit: IExploreParams["limit"],
  skip: IExploreParams["skip"],
): Promise<IIExploreItem[]> => {
  try {
    const {data} = await apollo.query({
      query: EXPOLRE_QUERY,
      variables: {
        first: limit,
        skip,
      },
    });
    return (data?.governorProjects as IIExploreItem[]) || [];
  } catch (err) {
    return [] as IIExploreItem[];
  }
};

export const getExploreSearch = async (
  limit: IExploreParams["limit"],
  skip: IExploreParams["skip"],
  name: IExploreParams["name"],
): Promise<IIExploreItem[]> => {
  try {
    const {data} = await apollo.query({
      query: DAO_LIST_NAME_SEARCH,
      variables: {
        first: limit,
        skip,
        name,
      },
    });
    return (data?.governorProjects as IIExploreItem[]) || [];
  } catch (err) {
    return [] as IIExploreItem[];
  }
};

//get governor detail by overview
export const getGovernorOverview = async (id: string): Promise<IIExploreItem> => {
  try {
    const {data} = await apollo.query({
      query: GOVERNOR_OVWEVIEW,
      variables: {id},
    });
    //console.log("data", data);
    return (data?.governorProject as IIExploreItem) || {};
  } catch (err) {
    return {} as IIExploreItem;
  }
};

export const getGovernorOverviewByHash = async (hash: string): Promise<IIExploreItem[]> => {
  try {
    const {data} = await apollo.query({
      query: GOVERNOR_OVWEVIEW_BY_HASH,
      variables: {hash},
    });
    //console.log("data", data);
    return (data?.governorProjects as IIExploreItem[]) || [];
  } catch (err) {
    return [] as IIExploreItem[];
  }
};

export const getMySpace = async (id: string): Promise<IProjectsItem[]> => {
  try {
    const {data} = await apollo.query({
      query: MY_SAPCE_QUERY,
      variables: {id},
    });
    return (data?.governorUser?.projects as IProjectsItem[]) || [];
  } catch (err) {
    return {} as IProjectsItem[];
  }
};
