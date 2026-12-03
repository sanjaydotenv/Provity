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
  updateLastMessage,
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
    if (!userMessage.trim()) return;

    const content = userMessage;

    dispatch(
      addMessage({
        role: "user",
        content,
      }),
    );

    dispatch(
      addMessage({
        role: "assistant",
        content: "",
      }),
    );

    setUserMessage("");

    try {
      const response = await chatAPI(content, currentConversation, accessToken);

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const reader = response.body.getReader();

      const decoder = new TextDecoder();

      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, {
          stream: true,
        });

        // SSE events ko separate karo
        const events = buffer.split(/\r?\n\r?\n/);

        // Incomplete event buffer mein rakho
        buffer = events.pop() || "";

        for (const event of events) {
          const lines = event.split(/\r?\n/);

          for (const line of lines) {
            if (!line.startsWith("data:")) continue;

            const data = line.slice(5).trim();

            if (!data) continue;

            try {
              const parsedData = JSON.parse(data);

              if (parsedData.conversationId) {
                dispatch(setCurrentConversation(parsedData.conversationId));

                continue;
              }

              if (typeof parsedData === "string") {
                dispatch(updateLastMessage(parsedData));
              }
            } catch (error) {
              console.log("SSE parsing error:", data);
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat streaming error:", error);
    }
  };

  return {
    handleAllConversation,
    handleAllMessagesByConversationId,
    handleUserMessage,
    handleUserMessageSend,
  };
};
