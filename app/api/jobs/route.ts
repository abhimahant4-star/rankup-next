import { createHash } from "node:crypto";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { connectDb } from "@/lib/server/db";
import { jobApplication } from "@/lib/validation";
import { FormHit } from "@/models/Misc";
import { JobApplication } from "@/models/JobApplication";

// Generous per network: a whole classroom can share one internet connection.
const PER_NETWORK_HOUR = 30;
const PER_MOBILE_DAY = 3;

/** Counts one submission for a key and rejects it when the limit is passed. */
async function limit(key: string, max: number, ms: number, message: string) {
  const now = new Date();
  const _id = createHash("sha256").update(`${process.env.AUTH_SECRET ?? ""}:${key}:${Math.floor(now.getTime() / ms)}`).digest("hex");
  const hit = await FormHit.findOneAndUpdate(
    { _id },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(now.getTime() + ms) } },
    { upsert: true, returnDocument: "after" },
  ).lean();
  if ((hit?.count ?? 0) > max) throw new HttpError(429, message);
}

/** Public: a student asks for job or internship help. */
export const POST = route(null, async (req) => {
  const { website, consent: _consent, ...data } = await readJson(req, jobApplication);
  void _consent;
  if (website) return ok(); // A bot filled the hidden field: pretend it worked, store nothing.
  await connectDb();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  await limit(`jobs:ip:${ip}`, PER_NETWORK_HOUR, 3_600_000, "Too many requests from this network. Please try again in an hour, or WhatsApp us.");
  await limit(`jobs:mobile:${data.mobile}`, PER_MOBILE_DAY, 86_400_000, "We already have your details. Our team will contact you soon.");
  await JobApplication.create(data);
  return ok({ ok: true }, 201);
});
