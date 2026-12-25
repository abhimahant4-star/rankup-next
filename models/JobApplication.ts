import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { JOB_STATUS } from "@/lib/jobs";

/** A student's request for job or internship help, sent from the public /jobs page. */
const JobApplicationSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    /** 10 digits. */
    mobile: { type: String, required: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    city: { type: String, required: true, trim: true },
    lookingFor: { type: String, required: true },
    field: { type: String, required: true },
    qualification: { type: String, required: true, trim: true },
    experience: { type: String, required: true },
    student: { type: String, required: true },
    skills: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    message: { type: String, default: "" },
    status: { type: String, enum: JOB_STATUS, default: "new", index: true },
    /** Private notes by the admin. */
    notes: { type: String, default: "" },
    updatedBy: String,
  },
  { timestamps: true },
);
JobApplicationSchema.index({ createdAt: -1 });

export type JobApplicationDoc = InferSchemaType<typeof JobApplicationSchema>;
export const JobApplication = (models.JobApplication as Model<JobApplicationDoc>) || model("JobApplication", JobApplicationSchema);
