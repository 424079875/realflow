import axios from "axios";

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

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么，比如添加授权头
    // const token = localStorage.getItem('token'); // 例如从本地存储中获取 token
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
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
    // 对响应数据做些什么
    return response.data; // 只返回数据部分
  },
  (error) => {
    // 对响应错误做些什么
    return Promise.reject(error);
  },
);

export default apiClient;
