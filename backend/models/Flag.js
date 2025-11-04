import mongoose from "mongoose";

const flagSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  enabled: { type: Boolean, default: false },
  description: String,
  rolloutPercentage: { type: Number, default: 100 } // for percentage rollout
});

export default mongoose.model("Flag", flagSchema);
