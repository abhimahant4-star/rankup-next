import "server-only";
import mongoose from "mongoose";

/** Thrown when MONGODB_URI is not set, so pages can show "database not connected" instead of crashing. */
export class DbNotConfiguredError extends Error {
  constructor() {
    super("MONGODB_URI is not set. Add it to .env.local (and to the Vercel project's Environment Variables).");
  }
}

export const isDbConfigured = () => Boolean(process.env.MONGODB_URI);

// One connection per server instance, reused across requests and hot reloads.
const cache = globalThis as unknown as { mongoConn?: Promise<typeof mongoose> };

export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new DbNotConfiguredError();
  cache.mongoConn ??= mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 10000 });
  try {
    return await cache.mongoConn;
  } catch (e) {
    cache.mongoConn = undefined; // let the next request retry
    throw e;
  }
}
