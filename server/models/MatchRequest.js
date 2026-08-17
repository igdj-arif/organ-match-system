import mongoose from "mongoose";

const matchRequestSchema = new mongoose.Schema(
  {
    donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    organ: { type: String, required: true },
    initiatedBy: { type: String, enum: ["donor", "recipient"], required: true },
    status: {
      type: String,
      enum: ["pending", "accepted", "declined", "completed", "cancelled"],
      default: "pending",
    },
    compatibilityScore: { type: Number, default: 0 },
    urgency: { type: String, enum: ["critical", "high", "medium", "low"], default: "medium" },
    message: { type: String, default: "" },
  },
  { timestamps: true }
);

matchRequestSchema.index({ donor: 1, recipient: 1, organ: 1 }, { unique: false });

export default mongoose.model("MatchRequest", matchRequestSchema);
