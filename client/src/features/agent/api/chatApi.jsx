import { axiosInsatnce } from "../../../config/axiosInstance";

export const getAllConversationAPI = async (accessToken) => {
  return await axiosInsatnce.get("/agent/get-all-conversation", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};
