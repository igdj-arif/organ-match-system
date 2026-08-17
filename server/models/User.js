import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const ORGANS = ["Kidney", "Liver", "Heart", "Lung", "Pancreas", "Cornea", "Bone Marrow", "Small Intestine"];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: ["donor", "recipient"], required: true },

    // Profile / matching fields - filled in after registration via Profile page
    bloodGroup: { type: String, enum: BLOOD_GROUPS, default: null },
    city: { type: String, default: "" },
    age: { type: Number, default: null },
    gender: { type: String, enum: ["male", "female", "other", ""], default: "" },

    // Donor-specific: organs they are willing to donate
    organsToDonate: [{ type: String, enum: ORGANS }],
    availability: { type: String, enum: ["available", "unavailable"], default: "available" },

    // Recipient-specific: single organ needed + urgency
    organNeeded: { type: String, enum: ORGANS, default: null },
    urgency: { type: String, enum: ["critical", "high", "medium", "low"], default: "medium" },

    medicalNotes: { type: String, default: "" },
    profileComplete: { type: Boolean, default: false },

    settings: {
      emailAlerts: { type: Boolean, default: true },
      smsAlerts: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const BLOOD_GROUP_LIST = BLOOD_GROUPS;
export const ORGAN_LIST = ORGANS;

export default mongoose.model("User", userSchema);
