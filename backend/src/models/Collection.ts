import mongoose from "mongoose";
export interface ICollection {
  _id: string;
  name: string;
  owner: string | null;
  analysisIds: string[] | null;
  isDefault: boolean;
  data: any;
  collaborators: string[] | null;
  createdAt: Date;
}

const CollectionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: String, default: null },
  analysisIds: { type: [String], default: null },
  isDefault: { type: Boolean, default: false },
  data: { type: Object },
  collaborators: { type: [String], default: null}, 
  createdAt: { type: Date, default: Date.now },
});

const Collection = mongoose.model("Collection", CollectionSchema);
export default Collection;
