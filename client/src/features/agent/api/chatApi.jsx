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
  return await axiosInsatnce.get(`/agent/get-all-messages/${conversationId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};

export const chatAPI = (content, conversationId, accessToken) => {
  console.log(content , conversationId , accessToken)
  const response = fetch("/api/agent/chat", {
    method: "post",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },

    body: JSON.stringify({
      content,
      conversationId,
    }),
  });

  return response;
};
