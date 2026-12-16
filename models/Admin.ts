import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const AdminSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    /** Bumped on password change: invalidates every existing login of this admin. */
    sessionVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export type AdminDoc = InferSchemaType<typeof AdminSchema>;
export const Admin = (models.Admin as Model<AdminDoc>) || model("Admin", AdminSchema);
