import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    allConversation: [],
    messages: [],
    conversation: null,
    aiLatestMessages: null,
  },
  reducers: {
    setAllConversation: (state, action) => {
      state.allConversation = action.payload;
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
  },
});

export const { setAllConversation , setMessages } = chatSlice.actions;
export default chatSlice.reducer;
