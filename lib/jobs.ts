/** Choices on the Jobs page form, shared by the form, the API validation and the admin panel. */
export const LOOKING_FOR = ["Job", "Internship", "Job or internship"] as const;

export const JOB_FIELDS = [
  "Digital Marketing",
  "SEO",
  "Web Development",
  "Web Design",
  "UI UX Design",
  "Graphic Designing",
  "AI",
  "Programming (Python, Java, PHP, C++)",
  "Computer Operator / Data Entry",
  "Other",
] as const;

export const EXPERIENCE = ["Fresher", "Less than 1 year", "1 to 3 years", "More than 3 years"] as const;

export const STUDENT = ["Yes, I study here now", "Yes, I studied here before", "No"] as const;

export const JOB_STATUS = ["new", "contacted", "placed", "closed"] as const;
export type JobStatus = (typeof JOB_STATUS)[number];
export const JOB_STATUS_LABEL: Record<JobStatus, string> = { new: "New", contacted: "Contacted", placed: "Placed", closed: "Closed" };
