import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
      default: "New conversation",
    },
    lastMessage: { type: Date, default: null },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "lastUpdate" },
  },
);

const conversationModel = new mongoose.model("Conversations", conversationSchema);


export default conversationModel;