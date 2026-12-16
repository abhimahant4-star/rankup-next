// Creates the first admin account (or resets an admin's password).
// Usage:  npm run create-admin
// Reads MONGODB_URI from .env.local and asks for name, email and password in the terminal.
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set. Put it in .env.local first.");
  process.exit(1);
}

// Line iterator rather than rl.question(), so answers can also be piped in.
const rl = readline.createInterface({ input: stdin, terminal: false });
const lines = rl[Symbol.asyncIterator]();
const ask = async (q) => {
  stdout.write(q);
  const { value } = await lines.next();
  return value ?? "";
};
const name = (await ask("Admin name: ")).trim();
const email = (await ask("Admin email (used to log in): ")).trim().toLowerCase();
const password = await ask("Password (min 8 characters): ");
rl.close();

if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8 || password.length > 72) {
  console.error("Need a name, a valid email and a password of 8–72 characters.");
  process.exit(1);
}

await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
const admins = mongoose.connection.collection("admins");
const passwordHash = await bcrypt.hash(password, 12);
const existing = await admins.findOne({ email });
if (existing) {
  await admins.updateOne({ _id: existing._id }, { $set: { name, passwordHash, updatedAt: new Date() }, $inc: { sessionVersion: 1 } });
  console.log(`Password reset for admin ${email}.`);
} else {
  await admins.createIndex({ email: 1 }, { unique: true });
  await admins.insertOne({ name, email, passwordHash, sessionVersion: 0, createdAt: new Date(), updatedAt: new Date() });
  console.log(`Admin ${email} created. Log in at /login.`);
}
await mongoose.disconnect();
