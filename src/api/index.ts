import apiClient from "@/utils/request";

// 加入组织
export const follow = async (data: object) => {
  try {
    const response = await apiClient.post("follow", data);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

// 设置组织的管理员
export const setfollowAdmin = async (data: object) => {
  try {
    const response = await apiClient.post("follow/admin/set", data);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};
// 组织加入的人数
export const getFollowCount = async (data: object) => {
  try {
    const response = await apiClient.get("follow/count", {params: data});
    return response;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};

// 组织中所有的成员
export const getFollowAllUser = async (data: object) => {
  try {
    const response = await apiClient.get("follow/follower/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

// 返回成员加入的所有组织
export const getFollowList = async (data: object) => {
  try {
    const response = await apiClient.get("follow/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};
// 退出组织
export const unfollow = async (data: object) => {
  try {
    const response = await apiClient.post("follow/unfollow", data);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

//
export const verifyToken = async (data: object) => {
  try {
    const response = await apiClient.post("auth/verify", data);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const createProject = async (data: object) => {
  try {
    const response = await apiClient.post("project/create", data);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getTokenList = async (data: object) => {
  try {
    const response = await apiClient.get("token/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getSellTokenList = async (data: object) => {
  try {
    const response = await apiClient.get("token/sell/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getInvestList = async (data: object) => {
  try {
    const response = await apiClient.get("invest/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getMarkettList = async (data: object) => {
  try {
    const response = await apiClient.get("market/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getUserProjectList = async (data: object) => {
  try {
    const response = await apiClient.get("user/project/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getUserSellList = async (data: object) => {
  try {
    const response = await apiClient.get("user/sell/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getUserOrderList = async (data: object) => {
  try {
    const response = await apiClient.get("user/order/list", {params: data});
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const getInvestDetail = async (releaseId: string) => {
  try {
    const response = await apiClient.get(`/invest/details/${releaseId}`);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};
