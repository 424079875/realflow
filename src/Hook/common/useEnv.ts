import {useMemo} from "react";

const useEnv = () => {
  const env = import.meta.env.VITE_ENV as "prod" | "dev";
  return useMemo(() => env, [env]);
};

export default useEnv;
