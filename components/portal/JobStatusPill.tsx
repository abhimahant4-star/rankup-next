import { JOB_STATUS_LABEL, type JobStatus } from "@/lib/jobs";
import { Pill, type Tone } from "./ui";

const TONE: Record<JobStatus, Tone> = { new: "amber", contacted: "accent", placed: "brand", closed: "muted" };

export const JobStatusPill = ({ status }: { status: JobStatus }) => <Pill tone={TONE[status]}>{JOB_STATUS_LABEL[status]}</Pill>;
