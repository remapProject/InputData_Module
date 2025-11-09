import mongoose from "mongoose";

const SharedLinkSchema = new mongoose.Schema(
  {
    hash: { type: String, required: true },
    mode: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { strict: false }
);

const SharedLink = mongoose.model("SharedLink", SharedLinkSchema);
export default SharedLink;
