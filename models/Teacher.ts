import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const FaceSchema = new Schema(
  {
    /** Face templates: one 128-number embedding per captured sample. Never sent to the browser. */
    descriptors: { type: [[Number]], default: undefined },
    registeredAt: Date,
    registeredBy: String,
    consentAt: Date,
  },
  { _id: false },
);

const TeacherSchema = new Schema(
  {
    /** Human-readable ID, e.g. RUD-T0001. Auto-generated, never reused. */
    teacherId: { type: String, required: true, unique: true },
    fullName: { type: String, required: true, trim: true },
    /** Small JPEG as a data URL. Loaded only by the photo route. */
    photo: { type: String, select: false },
    hasPhoto: { type: Boolean, default: false },
    fatherName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    address: { type: String, required: true, trim: true },
    qualification: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    joiningDate: { type: String, required: true }, // YYYY-MM-DD
    salary: { type: Number, min: 0 },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    status: { type: String, enum: ["active", "inactive"], default: "active", index: true },
    face: { type: FaceSchema, select: false },
    faceRegistered: { type: Boolean, default: false },
    /** Bumped on password change or deactivation: logs the teacher out everywhere. */
    sessionVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

TeacherSchema.index({ fullName: "text", teacherId: "text" });

export type TeacherDoc = InferSchemaType<typeof TeacherSchema>;
export const Teacher = (models.Teacher as Model<TeacherDoc>) || model("Teacher", TeacherSchema);
