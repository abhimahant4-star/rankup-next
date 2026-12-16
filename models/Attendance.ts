import { Schema, Types, model, models, type InferSchemaType, type Model } from "mongoose";

const CorrectionSchema = new Schema(
  {
    at: { type: Date, required: true },
    by: { type: String, required: true }, // admin name and email
    reason: { type: String, required: true },
    before: { checkIn: Date, checkOut: Date },
    after: { checkIn: Date, checkOut: Date },
  },
  { _id: false },
);

/** One document per teacher per day. Times are set by the server clock, never the device. */
const AttendanceSchema = new Schema(
  {
    teacher: { type: Types.ObjectId, ref: "Teacher", required: true },
    date: { type: String, required: true }, // YYYY-MM-DD, India time
    checkIn: Date,
    checkOut: Date,
    checkInMethod: { type: String, enum: ["face", "manual"] },
    checkOutMethod: { type: String, enum: ["face", "manual"] },
    /** Face match distance (lower = closer); kept for audits. */
    checkInDistance: Number,
    checkOutDistance: Number,
    corrections: { type: [CorrectionSchema], default: [] },
  },
  { timestamps: true },
);

// The unique index is what makes a second check-in on the same day impossible, even with two requests at once.
AttendanceSchema.index({ teacher: 1, date: 1 }, { unique: true });
AttendanceSchema.index({ date: 1 });

export type AttendanceDoc = InferSchemaType<typeof AttendanceSchema>;
export const Attendance = (models.Attendance as Model<AttendanceDoc>) || model("Attendance", AttendanceSchema);
