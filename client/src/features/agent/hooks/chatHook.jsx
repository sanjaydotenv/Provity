import {
  getAllConversationAPI,
  getAllMessagesByConversationIdAPI,
} from "../api/chatApi";
import { useDispatch, useSelector } from "react-redux";
import {
  setAllConversation,
  setCurrentConversation,
  setMessages,
} from "../state/chat.slice";

export const useChatHook = () => {
  const dispatch = useDispatch();
  const { accessToken } = useSelector((state) => state.auth);

  const handleAllConversation = async (accessToken) => {
    const response = await getAllConversationAPI(accessToken);
    dispatch(setAllConversation(response.data.conversations));
  };

  const handleAllMessagesByConversationId = async (conversationId) => {
    const response = await getAllMessagesByConversationIdAPI(
      conversationId,
      accessToken,
    );
    dispatch(setMessages(response.data.messages));
    dispatch(setCurrentConversation(response.data.messages[0].conversationId));
  };

  return { handleAllConversation, handleAllMessagesByConversationId };
};
