import mongoose from 'mongoose';

const ComingSoonLeadSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  mobile: { type: String, default: "" },
  notify: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("ComingSoonLead", ComingSoonLeadSchema);