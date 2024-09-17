import {chainInfo} from "@/utils/constants/global";
import {useState, useCallback} from "react";
import {useAccount, useSignMessage} from "wagmi";

const useSignMessageHandler = () => {
  const [signing, setSigning] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  // const message = import.meta.env.VITE_SIGN_DATA; // 添加状态来存储消息
  const [error, setError] = useState<string>();
  const {address} = useAccount();
  const LOCAL_STORAGE_KEY_PREFIX = `signature_cache_${chainInfo.chainId}_${address}_`;
  const {signMessage} = useSignMessage({
    onSuccess: (res) => {
      setSignature(res); // 存储签名结果
      setSigning(false); // 重置签名状态

      // 缓存签名结果到 localStorage
      if (res) {
        localStorage.setItem(
          LOCAL_STORAGE_KEY_PREFIX + import.meta.env.VITE_SIGN_DATA,
          JSON.stringify(res),
        );
      }
    },
    onError: (err) => {
      setError(err.toString()); // 存储错误信息
      setSigning(false); // 重置签名状态
    },
  });

  const signData = useCallback(async () => {
    try {
      setSigning(true); // 设置签名状态为正在进行中
      // 检查 localStorage 中是否已存在签名数据
      const cachedSignature = localStorage.getItem(
        LOCAL_STORAGE_KEY_PREFIX + import.meta.env.VITE_SIGN_DATA,
      );
      if (cachedSignature) {
        setSignature(JSON.parse(cachedSignature));
        setSigning(false);
        return;
      }

      // 否则进行签名
      await signMessage();
    } catch (err) {
      setError(err?.toString()); // 捕获并设置错误
      setSigning(false); // 重置签名状态
    }
  }, [signMessage, LOCAL_STORAGE_KEY_PREFIX]);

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

  return {signing, signature, error, signData, isSignatureCached, getSignature};
};

export default useSignMessageHandler;
