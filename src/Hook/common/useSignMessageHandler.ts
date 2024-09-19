import {chainInfo} from "@/utils/constants/global";
import {useState, useCallback} from "react";
import {useAccount} from "wagmi";
import {signMessage} from "@wagmi/core";
const useSignMessageHandler = () => {
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState<string>();
  const {address} = useAccount();
  const LOCAL_STORAGE_KEY_PREFIX = `signature_cache_${chainInfo.chainId}_${address}_`;
  const signData = async () => {
    try {
      // 检查 localStorage 中是否已存在签名数据
      const cachedSignature = localStorage.getItem(
        LOCAL_STORAGE_KEY_PREFIX + import.meta.env.VITE_SIGN_DATA,
      );
      if (cachedSignature) {
        return JSON.parse(cachedSignature);
      }

      // 否则进行签名
      const result = await signMessage({
        message: import.meta.env.VITE_SIGN_DATA,
      });
      localStorage.setItem(
        LOCAL_STORAGE_KEY_PREFIX + import.meta.env.VITE_SIGN_DATA,
        JSON.stringify(result),
      );
      return result;
    } catch (err) {
      setError(err?.toString()); // 捕获并设置错误
      setSigning(false); // 重置签名状态
    }
  };

  // 方法来判断 localStorage 中是否存在特定的签名数据
  const isSignatureCached = useCallback(
    (data?: string) => {
      return (
        localStorage.getItem(
          LOCAL_STORAGE_KEY_PREFIX + (data ?? import.meta.env.VITE_SIGN_DATA),
        ) !== null
      );
    },
    [LOCAL_STORAGE_KEY_PREFIX],
  );

  const getSignature = useCallback(
    (data?: string) => {
      const cachedSignature = localStorage.getItem(
        LOCAL_STORAGE_KEY_PREFIX + (data ?? import.meta.env.VITE_SIGN_DATA),
      );
      return cachedSignature ? JSON.parse(cachedSignature) : false;
    },
    [LOCAL_STORAGE_KEY_PREFIX],
  );

  return {signing, error, signData, isSignatureCached, getSignature};
};

export default useSignMessageHandler;
