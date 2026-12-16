import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const BlogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    /** Markdown. */
    content: { type: String, default: "" },
    /** BlogImage id of the cover, or empty. */
    cover: { type: String, default: "" },
    coverAlt: { type: String, default: "" },
    category: { type: String, required: true, trim: true, index: true },
    tags: { type: [String], default: [] },
    author: { type: String, default: "Rank Up Digitaly Team" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    publishedAt: { type: Date, index: true },
    readingMinutes: { type: Number, default: 1 },
    updatedBy: String,
  },
  { timestamps: true },
);

export type BlogPostDoc = InferSchemaType<typeof BlogPostSchema>;
export const BlogPost = (models.BlogPost as Model<BlogPostDoc>) || model("BlogPost", BlogPostSchema);

/** Images uploaded for blog posts (Vercel has no writable disk, so they live in MongoDB). */
const BlogImageSchema = new Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
    width: Number,
    height: Number,
    name: String,
  },
  { timestamps: true },
);
export const BlogImage = (models.BlogImage as Model<{ data: Buffer; contentType: string; width?: number; height?: number; name?: string }>) || model("BlogImage", BlogImageSchema);
