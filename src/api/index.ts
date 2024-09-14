import apiClient from "@/utils/request";

// 加入组织
export const follow = async (data: any) => {
    try {
        const response = await apiClient.post('follow', data);
        return response;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

// 设置组织的管理员
export const setfollowAdmin = async (data: any) => {
    try {
        const response = await apiClient.post('follow/admin/set', data);
        return response;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};
// 组织加入的人数
export const getFollowCount = async (data: any) => {
    try {
        const response = await apiClient.get('follow/count', { params: data });
        return response;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
};

// 组织中所有的成员
export const getFollowAllUser = async (data: any) => {
    try {
        const response = await apiClient.get('follow/follower/list', { params: data });
        return response;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

// 返回成员加入的所有组织
export const getFollowList = async (data: any) => {
    try {
        const response = await apiClient.get('follow/list', { params: data });
        return response;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};
// 退出组织
export const unfollow = async (data: any) => {
    try {
        const response = await apiClient.post('follow/unfollow', data);
        return response;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};