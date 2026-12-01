import { getAllConversationAPI } from "../api/chatApi";
import { useDispatch } from "react-redux";
import { setAllConversation } from "../state/chat.slice";

export const useChatHook = () => {
  const dispatch = useDispatch();

  const handleAllConversation = async (accessToken) => {
    const response = await getAllConversationAPI(accessToken);
    dispatch(setAllConversation(response.data.conversations));
  };

  return { handleAllConversation };
};
