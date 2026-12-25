import { Schema, model, models, type Model } from "mongoose";

/** Sequence numbers (teacher IDs). */
const CounterSchema = new Schema({ _id: String, seq: { type: Number, default: 0 } });
export const Counter = (models.Counter as Model<{ _id: string; seq: number }>) || model("Counter", CounterSchema);

/** Liveness challenges already used: each can mark attendance once. Mongo deletes them when they expire. */
const UsedChallengeSchema = new Schema({ _id: String, expiresAt: { type: Date, expires: 0 } });
export const UsedChallenge = (models.UsedChallenge as Model<{ _id: string; expiresAt: Date }>) || model("UsedChallenge", UsedChallengeSchema);

/** Failed logins per username, for lockout. Expire 15 minutes after the last failure. */
const LoginFailSchema = new Schema({ _id: String, count: { type: Number, default: 0 }, expiresAt: { type: Date, expires: 0 } });
export const LoginFail = (models.LoginFail as Model<{ _id: string; count: number; expiresAt: Date }>) || model("LoginFail", LoginFailSchema);

/** Public form submissions counted per sender, against spam. The key is a hash, never the IP address itself. */
const FormHitSchema = new Schema({ _id: String, count: { type: Number, default: 0 }, expiresAt: { type: Date, expires: 0 } });
export const FormHit = (models.FormHit as Model<{ _id: string; count: number; expiresAt: Date }>) || model("FormHit", FormHitSchema);
