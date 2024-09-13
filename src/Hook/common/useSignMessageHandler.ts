import {useState, useCallback} from "react";
import {useSignMessage} from "wagmi";

const LOCAL_STORAGE_KEY_PREFIX = "signature_cache_";

const useSignMessageHandler = () => {
  const [signing, setSigning] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  const [message, setMessage] = useState<string>(); // 添加状态来存储消息
  const [error, setError] = useState<string>();

  const {signMessage} = useSignMessage({
    onSuccess: (res) => {
      setSignature(res); // 存储签名结果
      setSigning(false); // 重置签名状态

      // 缓存签名结果到 localStorage
      if (res) {
        localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + message, JSON.stringify(res));
      }
    },
    onError: (err) => {
      setError(err.toString()); // 存储错误信息
      setSigning(false); // 重置签名状态
    },
  });

  const signData = useCallback(
    async (message: string) => {
      try {
        setSigning(true); // 设置签名状态为正在进行中
        setMessage(message);
        // 检查 localStorage 中是否已存在签名数据
        const cachedSignature = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + message);
        if (cachedSignature) {
          setSignature(JSON.parse(cachedSignature));
          setSigning(false);
          return;
        }

        // 否则进行签名
        await signMessage({message});
      } catch (err) {
        setError(err?.toString()); // 捕获并设置错误
        setSigning(false); // 重置签名状态
      }
    },
    [signMessage],
  );

  // 方法来判断 localStorage 中是否存在特定的签名数据
  const isSignatureCached = useCallback((message: string) => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + message) !== null;
  }, []);

  const getSignature = useCallback((message: string) => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + message);
  }, []);

  return {signing, signature, error, signData, isSignatureCached, getSignature};
};

export default useSignMessageHandler;
