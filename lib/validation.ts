import { z } from "zod";
import { EXPERIENCE, JOB_FIELDS, JOB_STATUS, LOOKING_FOR, STUDENT } from "./jobs";

/** Request schemas, shared by the API routes (which enforce them) and the forms (which pre-check them). */

const text = (label: string, min = 2, max = 120) =>
  z.string({ error: `${label} is required.` }).trim().min(min, `${label} must be at least ${min} characters.`).max(max, `${label} is too long.`);

export const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date.").refine((d) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)), "Use a valid date.");
export const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use a valid month.");
export const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a valid time.");

/** Indian mobile number, stored as 10 digits. */
export const mobile = z
  .string({ error: "Mobile number is required." })
  .transform((s) => s.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."));

export const password = z.string().min(8, "Password must be at least 8 characters.").max(72, "Password is too long.");

export const username = z
  .string({ error: "Username is required." })
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9._@-]{3,60}$/, "Username: 3–60 characters, letters, numbers, . _ @ - only.");

/** Profile photo resized in the browser: a JPEG data URL, at most ~300 KB. */
export const photo = z
  .string()
  .regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "Photo must be a JPEG image.")
  .max(400_000, "Photo is too large.");

const teacherFields = {
  fullName: text("Full name"),
  fatherName: text("Father's name"),
  mobile,
  email: z.email("Enter a valid email address.").trim().toLowerCase(),
  address: text("Address", 5, 300),
  qualification: text("Qualification", 2, 120),
  department: text("Subject / Department", 2, 120),
  joiningDate: day,
  salary: z.number().min(0, "Salary cannot be negative.").max(10_000_000, "Salary looks too large.").nullable().optional(),
  username,
  photo: photo.nullable().optional(),
};

export const teacherCreate = z.object({ ...teacherFields, password });
export const teacherUpdate = z.object({
  ...teacherFields,
  password: password.optional().or(z.literal("")),
  status: z.enum(["active", "inactive"]).optional(),
});
export type TeacherInput = z.infer<typeof teacherCreate>;

export const login = z.object({
  username: z.string().trim().toLowerCase().min(1, "Enter your username or email.").max(120),
  password: z.string().min(1, "Enter your password.").max(72),
});

/** A face embedding from face-api.js: 128 finite numbers. */
export const descriptor = z.array(z.number().finite().min(-2).max(2)).length(128);

export const faceRegister = z.object({
  descriptors: z.array(descriptor).min(3, "Capture at least 3 face samples.").max(10),
  consent: z.literal(true, { error: "The teacher's consent is required." }),
});

/** One analysed camera frame sent with an attendance attempt. */
export const frame = z.object({
  t: z.number().finite(), // ms since the challenge started
  descriptor,
  ear: z.number().finite().min(0).max(1), // eye aspect ratio: drops when the eyes close
  yaw: z.number().finite().min(-1).max(1), // nose offset between the eyes: negative = turned to their right
  score: z.number().finite().min(0).max(1), // face detection confidence
});

export const markAttendance = z.object({
  token: z.string().min(20).max(2000),
  action: z.enum(["check-in", "check-out"]),
  frames: z.array(frame).min(6, "Not enough camera frames. Please try again.").max(120),
});

export const correction = z
  .object({
    teacherId: z.string().regex(/^[a-f0-9]{24}$/, "Invalid teacher."),
    date: day,
    checkIn: time.or(z.literal("")),
    checkOut: time.or(z.literal("")),
    reason: text("Reason", 5, 300),
  })
  .refine((c) => !c.checkOut || c.checkIn, { message: "Add a check-in time before a check-out time.", path: ["checkIn"] })
  .refine((c) => !c.checkIn || !c.checkOut || c.checkOut > c.checkIn, { message: "Check-out must be after check-in.", path: ["checkOut"] });

export const changePassword = z.object({ current: z.string().min(1, "Enter your current password."), next: password });

export const adminCreate = z.object({ name: text("Name"), email: z.email("Enter a valid email address.").trim().toLowerCase(), password });

/** Blog post from the admin editor. A published post needs real content; a draft can be rough. */
export const blogPost = z
  .object({
    title: text("Title", 5, 120),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "URL slug: lowercase letters, numbers and dashes only.")
      .max(100, "URL slug is too long."),
    excerpt: text("Short summary", 20, 300),
    content: z.string().max(100_000, "The article is too long."),
    cover: z.string().regex(/^([a-f0-9]{24})?$/, "Invalid cover image.").default(""),
    coverAlt: z.string().trim().max(160, "Cover description is too long.").default(""),
    category: text("Category", 2, 40),
    tags: z.array(z.string().trim().min(1).max(30)).max(10, "Use at most 10 tags.").default([]),
    author: text("Author", 2, 60),
    seoTitle: z.string().trim().max(70, "SEO title: at most 70 characters.").default(""),
    seoDescription: z.string().trim().max(170, "SEO description: at most 170 characters.").default(""),
    status: z.enum(["draft", "published"]),
    publishedAt: day.or(z.literal("")).default(""),
  })
  .refine((p) => p.status === "draft" || p.content.trim().length >= 300, {
    message: "A published post needs at least 300 characters of content.",
    path: ["content"],
  })
  .refine((p) => p.status === "draft" || !p.cover || p.coverAlt.length >= 5, {
    message: "Describe the cover image (alt text) for Google and screen readers.",
    path: ["coverAlt"],
  });
export type BlogPostInput = z.infer<typeof blogPost>;

/** Image upload: a JPEG/WebP/PNG data URL made by the browser, at most ~1.5 MB. */
export const blogImage = z.object({
  dataUrl: z
    .string()
    .regex(/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/, "Upload a JPG, PNG or WebP image.")
    .max(2_100_000, "Image is too large (max 1.5 MB after resizing)."),
  width: z.number().int().min(1).max(4000).optional(),
  height: z.number().int().min(1).max(4000).optional(),
  name: z.string().max(120).optional(),
});

/** Job / internship request from the public Jobs page. */
export const jobApplication = z.object({
  fullName: text("Full name", 2, 80),
  mobile,
  email: z.string({ error: "Email is required." }).trim().toLowerCase().max(120, "Email is too long.").pipe(z.email("Enter a valid email address.")),
  city: text("City", 2, 60),
  lookingFor: z.enum(LOOKING_FOR, { error: "Choose job or internship." }),
  field: z.enum(JOB_FIELDS, { error: "Choose the field you want to work in." }),
  qualification: text("Qualification", 2, 120),
  experience: z.enum(EXPERIENCE, { error: "Choose your experience." }),
  student: z.enum(STUDENT, { error: "Tell us if you are a Rank Up student." }),
  skills: z.string().trim().max(300, "Skills: at most 300 characters.").default(""),
  // Opened from the admin panel, so only real web links are accepted.
  resumeUrl: z
    .string()
    .trim()
    .max(500, "Resume link is too long.")
    .refine((u) => !u || (/^https?:\/\//i.test(u) && URL.canParse(u)), "Paste the full link, starting with https://")
    .default(""),
  message: z.string().trim().max(1000, "Message: at most 1000 characters.").default(""),
  consent: z.literal(true, { error: "Please tick the box so we can contact you." }),
  // Hidden from people; bots fill it in.
  website: z.string().max(200).default(""),
});

export const jobUpdate = z.object({
  status: z.enum(JOB_STATUS),
  notes: z.string().trim().max(2000, "Notes: at most 2000 characters."),
});
