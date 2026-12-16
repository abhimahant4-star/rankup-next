// Saves the main admin from .env.local (ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD) into MongoDB right away.
// Usage:  npm run sync-admin
// (The site also does this by itself on the admin's next login.) Changing the password logs out old sessions.
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI;
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";
const name = process.env.ADMIN_NAME?.trim() || "Admin";
if (!uri || !email || !password) {
  console.error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local first.");
  process.exit(1);
}
if (password.length < 8 || password.length > 72) {
  console.error("ADMIN_PASSWORD must be 8–72 characters.");
  process.exit(1);
}

await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
const admins = mongoose.connection.collection("admins");
await admins.createIndex({ email: 1 }, { unique: true });
const now = new Date();
const existing = await admins.findOne({ email });
if (existing && (await bcrypt.compare(password, existing.passwordHash)) && existing.name === name) {
  console.log(`Admin ${email} is already up to date.`);
} else {
  await admins.updateOne(
    { email },
    { $set: { name, passwordHash: await bcrypt.hash(password, 12), updatedAt: now }, $inc: { sessionVersion: 1 }, $setOnInsert: { email, createdAt: now } },
    { upsert: true },
  );
  console.log(`Admin ${email} ${existing ? "updated" : "created"} in database "${mongoose.connection.db.databaseName}".`);
}
await mongoose.disconnect();
