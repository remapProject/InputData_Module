import mongoose from "mongoose";

const AnalysisSchema = new mongoose.Schema({
  owner: { type: String, required: true },
  name: { type: String, required: true },
  hash: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const Analysis = mongoose.model("Analysis", AnalysisSchema);
export default Analysis;
