// 
import { axiosInstance } from "./axios";

// AUTH APIs
export const signup = async (signupData) => {
  const response = await axiosInstance.post("/auth/signup", signupData);
  return response.data;
};

export const login = async (loginData) => {
  const response = await axiosInstance.post("/auth/login", loginData);
  return response.data;
};
 // ynha apan ko backand data bhejega ki user authrised h ya nhi ye store hoga is variable mai ki user authrised h ya nhi is api key ka use kar lenge aage authentification ke liye simple
export const getAuthUser = async () => {
  const res = await axiosInstance.get("/auth/me");
  return res.data;
};

export const completeOnboarding = async (userData) => {
  const response = await axiosInstance.post("/auth/onboarding", userData);
  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

// USERS / FRIENDS APIs
export async function getRecommendedUsers() {
  const response = await axiosInstance.get("/user");
  // Backend response ke hisab se array directly return karo
  return Array.isArray(response.data.RecommendedUsers)
    ? response.data.RecommendedUsers
    : [];
}

export async function getUserFriends() {
  const response = await axiosInstance.get("/user/friends");
  return Array.isArray(response.data.friends) ? response.data.friends : [];
}

export async function getOutgoingFriendReqs() {
  const response = await axiosInstance.get("/user/outgoing-friends-requests");
  return Array.isArray(response.data.outgoingRequests)
    ? response.data.outgoingRequests
    : [];
}

export async function sendFriendRequest(userId) {
  const response = await axiosInstance.post(`/user/friends-request/${userId}`);
  return response.data;
}

export async function getFriendRequests() {
  const response = await axiosInstance.get("/user/friends-request");
  return response.data;
}

export async function acceptFriendRequest(requestId) {
  const response = await axiosInstance.put(
    `/user/friends-request/${requestId}/accept`
  );
  return response.data;
}

// STREAM / CHAT TOKEN
export async function getStreamToken() {
  const response = await axiosInstance.get("/chat/token");
  return response.data;
}
