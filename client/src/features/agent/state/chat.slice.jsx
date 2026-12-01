import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    allConversation: [],
    messages: [],
    conversation: null,
    aiLatestMessages: null,
    currentConversation: null,
  },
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
  },
});

export const { setAllConversation, setMessages , setCurrentConversation } = chatSlice.actions;
export default chatSlice.reducer;
