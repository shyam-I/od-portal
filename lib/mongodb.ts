import mongoose, { Mongoose } from "mongoose"

// Ensure environment variable is defined
const MONGODB_URI: string = process.env.MONGODB_URI as string
if (!MONGODB_URI) throw new Error("Please define MONGODB_URI in .env.local")

// Module-scoped cache to prevent multiple connections in development
let cached: { conn: Mongoose | null; promise: Promise<Mongoose> | null } = {
  conn: null,
  promise: null,
}

export async function connectDB(): Promise<Mongoose> {
  if (cached.conn) return cached.conn

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => mongoose)
  }

  cached.conn = await cached.promise
  return cached.conn
}
