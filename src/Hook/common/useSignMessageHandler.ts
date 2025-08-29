import {useState, useCallback} from "react";
import {useAccount} from "wagmi";
import {signMessage} from "@wagmi/core";
import {verifyToken} from "@/api";
const useSignMessageHandler = () => {
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState<string>();
  const {address} = useAccount();
  const LOCAL_STORAGE_KEY_PREFIX = `signature_cache_${address}`;
  const signData = async () => {
    try {
      // 检查 localStorage 中是否已存在签名数据
      const cachedSignature = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX);
      if (cachedSignature) {
        return JSON.parse(cachedSignature);
      }
      // 否则进行签名
      const signature = await signMessage({
        message: import.meta.env.VITE_SIGN_DATA + address,
      });
      const result = await verifyToken({
        address,
        signature,
        message: import.meta.env.VITE_SIGN_DATA + address,
      });
      const token = result.data?.token;
      localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX, JSON.stringify(token));
      return token;
    } catch (err) {
      console.log("err:", err);
      setError(err?.toString()); // 捕获并设置错误
      setSigning(false); // 重置签名状态
    }
  };

  // 方法来判断 localStorage 中是否存在特定的签名数据
  const isSignatureCached = useCallback(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX) !== null;
  }, [LOCAL_STORAGE_KEY_PREFIX]);

  const getSignature = useCallback(() => {
    const cachedSignature = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX);
    return cachedSignature ? JSON.parse(cachedSignature) : false;
  }, [LOCAL_STORAGE_KEY_PREFIX]);

  return {signing, error, signData, isSignatureCached, getSignature};
};

export default useSignMessageHandler;
