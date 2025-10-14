import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"  // ✅ use bcryptjs (works better in Next.js edge/serverless)
import { connectDB } from "@/lib/mongodb"
import User from "@/model/user"

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json()

    // Connect to MongoDB
    await connectDB()

    // Find user by email and role
    const user = await User.findOne({ email, role })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Success — return user data
    return NextResponse.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
