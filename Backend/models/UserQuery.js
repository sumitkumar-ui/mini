import mongoose from "mongoose";

const userQuerySchema = new mongoose.Schema({
  interest: { type: String, required: true },
  education: { type: String, required: true },
  aiResponse: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("UserQuery", userQuerySchema);
