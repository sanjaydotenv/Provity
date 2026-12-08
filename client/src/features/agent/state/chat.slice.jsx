import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allConversation: [],
  messages: [],
  conversation: null,
  currentConversation: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,

  reducers: {
    setAllConversation: (state, action) => {
      state.allConversation = action.payload;
    },

    setMessages: (state, action) => {
      state.messages = action.payload;
    },

    setCurrentConversation: (state, action) => {
      state.currentConversation = action.payload;
    },

    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },

    updateLastMessage: (state, action) => {
      const lastMessage = state.messages[state.messages.length - 1];

      if (lastMessage && lastMessage.role === "assistant") {
        lastMessage.content = (lastMessage.content || "") + action.payload;
      }
    },

    clearMessages: (state) => {
      state.messages = [];
    },
  },
});

export const {
  setAllConversation,
  setMessages,
  setCurrentConversation,
  addMessage,
  updateLastMessage,
  clearMessages,
} = chatSlice.actions;

export default chatSlice.reducer;
