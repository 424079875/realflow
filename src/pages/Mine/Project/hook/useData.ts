import {getUserProjectList} from "@/api";
import {IExplore} from "@/type/explore";
import {useEffect, useState} from "react";
import {useAccount} from "wagmi";
interface IIExplore extends IExplore {
  id: string;
}
const useData = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<IIExplore[]>([]);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const {address} = useAccount();

  const getGraph = async () => {
    setLoading(true);

    const result = await getUserProjectList({});
    setList(result.data.response);
    setIsEmpty(result.data.response.length === 0);
    setLoading(false);
  };
  useEffect(() => {
    getGraph();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address]);
  return {loading, list, isEmpty};
};

export default useData;
