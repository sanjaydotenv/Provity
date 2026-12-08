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
    setUserMessage("");
    if (!userMessage.trim()) return;

    const content = userMessage.trim();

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

      if (!response.body) {
        throw new Error("Response stream is missing");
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

        const events = buffer.split(/\r?\n\r?\n/);

        buffer = events.pop() || "";

        for (const event of events) {
          const lines = event.split(/\r?\n/);

          for (const line of lines) {
            if (!line.startsWith("data:")) continue;

            const data = line.slice(5).trim();

            if (!data) continue;

            try {
              const parsedData = JSON.parse(data);

              // Conversation ID
              if (parsedData.type === "conversation") {
                dispatch(setCurrentConversation(parsedData.conversationId));

                continue;
              }

              // AI message chunk
              if (parsedData.type === "message") {
                dispatch(updateLastMessage(parsedData.content));

                continue;
              }

              // Browser tool status
              if (parsedData.type === "tool_status") {
                console.log("Tool status:", parsedData.message);
                continue;
              }

              // Browser tool result
              if (parsedData.type === "tool_result") {
                console.log("Tool result:", parsedData.result);
                continue;
              }

              // Stream completed
              if (parsedData.type === "done") {
                console.log("Stream completed");
                continue;
              }

              // Backend error
              if (parsedData.type === "error") {
                console.error("Backend error:", parsedData.message);
              }
            } catch (error) {
              console.error("SSE parsing error:", error);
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
    userMessage
  };
};
