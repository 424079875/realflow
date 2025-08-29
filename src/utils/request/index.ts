import axios from "axios";
import {getAccount, signMessage} from "@wagmi/core";
import {verifyToken} from "@/api";
// 创建 Axios 实例
const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_ENV == "dev"
      ? import.meta.env.VITE_TESTNET_BASE_URL
      : import.meta.env.VITE_MAINNET_BASE_URL,
  timeout: 15000, // 设置请求超时时间
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false; // 是否正在刷新 Token
let requestsQueue: any[] = []; // 重试队列，存储待重发的请求

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    console.log(config);
    // 在发送请求之前做些什么，比如添加授权头
    const LOCAL_STORAGE_KEY_PREFIX = `signature_cache_${getAccount().address}`;
    const token = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX); // 例如从本地存储中获取 token
    if (token) {
      config.headers.Authorization = `Bearer ${JSON.parse(token)}`;
    }
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  },
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code !== 1000 && res.code !== 1005) {
      // 非 1005 的其他错误，按需处理
      console.log("非 1005 的其他错误，按需处理", res);
      return Promise.reject(res);
    }
    return res;
  },
  async (error) => {
    const originalRequest = error.config;
    const {code} = error.response?.data || {};
    // 检测到 1005 错误码且未在刷新 Token
    if (code === 1005 && !originalRequest._retry) {
      if (!isRefreshing) {
        isRefreshing = true;
        originalRequest._retry = true; // 标记该请求已重试
        console.log("fsddfsd", originalRequest);
        try {
          // 调用登录接口刷新 Token（示例）
          const newToken = await refreshToken();
          console.log("newtoken", newToken);
          // 重试队列中的请求
          requestsQueue.forEach((cb) => cb(newToken));
          requestsQueue = [];
          isRefreshing = false;

          // 重新发送原始请求
          return apiClient(originalRequest);
        } catch (refreshError) {
          // 刷新 Token 失败，清空队列并跳转登录
          requestsQueue = [];
          localStorage.removeItem(`signature_cache_${getAccount().address}`);
          // window.location.href = '/';
          return Promise.reject(refreshError);
        }
      } else {
        // 正在刷新 Token，将请求加入队列
        return new Promise((resolve) => {
          requestsQueue.push((token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(apiClient(originalRequest));
          });
        });
      }
    }

    // 其他错误直接拒绝
    return Promise.reject(error);
  },
);

const refreshToken = async () => {
  const address = getAccount().address;
  const LOCAL_STORAGE_KEY_PREFIX = `signature_cache_${address}`;
  const signature = await signMessage({
    message: import.meta.env.VITE_SIGN_DATA + address,
  });
  localStorage.removeItem(LOCAL_STORAGE_KEY_PREFIX);
  const result = await verifyToken({
    address,
    signature,
    message: import.meta.env.VITE_SIGN_DATA + address,
  });
  console.log("refreshTokenresult", result);
  const token = result.data?.token;
  localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX, JSON.stringify(token));
  return token;
};

export default apiClient;
