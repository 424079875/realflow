import {erc20ABI} from "wagmi";
import {readContracts} from "@wagmi/core";

const getTokenInfo = async (contract: string) => {
  const erc20Contract = {
    address: contract as `0x${string}`,
    abi: erc20ABI,
  } as const;

  const result = await readContracts({
    contracts: [
      {
        ...erc20Contract,
        functionName: "symbol",
      },
      {
        ...erc20Contract,
        functionName: "decimals",
      },
      {
        ...erc20Contract,
        functionName: "name",
      },
    ],
  });

  return {
    symbol: result[0].result ?? "",
    decimals: result[1].result?.toString() ?? "",
    name: result[2].result ?? "",
  };
};

export default getTokenInfo;
