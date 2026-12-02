import {
  getAllConversationAPI,
  getAllMessagesByConversationIdAPI,
} from "../api/chatApi";
import { useDispatch, useSelector } from "react-redux";
import {
  addMessage,
  setAllConversation,
  setCurrentConversation,
  setMessages,
} from "../state/chat.slice";
import { useState } from "react";

export const useChatHook = () => {
  const dispatch = useDispatch();
  const [userMessage, setUserMessage] = useState({
    role: "user",
    content: "",
  });

  const { accessToken } = useSelector((state) => state.auth);
  const { messages } = useSelector((state) => state.chat);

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

  const handleUserMessage = (e) => {
    const msg = e.target.value;

    console.log(msg);
    setUserMessage({ ...userMessage, content: msg });
  };

  const handleUserMessageSend = async () => {
    if (!userMessage.content?.trim()) return;

    // New message object
    const newMessage = {
      role: "user",
      content: userMessage.content,
    };

    dispatch(addMessage(newMessage));

    
  };

  return {
    handleAllConversation,
    handleAllMessagesByConversationId,
    handleUserMessage,
    handleUserMessageSend,
  };
};
