import {
  chatAPI,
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
  const [userMessage, setUserMessage] = useState("");

  const { accessToken } = useSelector((state) => state.auth);
  const { currentConversation } = useSelector((state) => state.chat);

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

    setUserMessage(msg);
  };

  const handleUserMessageSend = async () => {
    console.log(userMessage);

    // New message object
    const newMessage = {
      role: "user",
      content: userMessage,
    };

    dispatch(addMessage(newMessage));

    const response = await chatAPI(
      userMessage,
      currentConversation,
      accessToken,
    );

    const reader = response.body.getReader();

    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, {
        stream: true,
      });

      console.log(chunk);
    }
  };

  return {
    handleAllConversation,
    handleAllMessagesByConversationId,
    handleUserMessage,
    handleUserMessageSend,
  };
};
