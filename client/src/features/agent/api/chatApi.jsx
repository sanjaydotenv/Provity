import { axiosInsatnce } from "../../../config/axiosInstance";

export const getAllConversationAPI = async (accessToken) => {
  return await axiosInsatnce.get("/agent/get-all-conversation", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};

export const getAllMessagesByConversationIdAPI = async (
  conversationId,
  accessToken,
) => {
  return await axiosInsatnce.get(`/agent/get-all-messages/${conversationId}` , {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
};
