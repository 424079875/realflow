import {getExploreNoSearch} from "@/graph";
import {useEffect} from "react";

const Graph = () => {
  useEffect(() => {
    const getGraph = async () => {
      const res = await getExploreNoSearch(1, 0);
      console.log(res);
    };
    getGraph();
  }, []);
  return <div>Graph</div>;
};

export default Graph;
