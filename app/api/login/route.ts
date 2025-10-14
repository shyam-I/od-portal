import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import User from "@/model/user"

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json()
    await connectDB()

    const user = await User.findOne({ email, role })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    const isValid = await bcrypt.compare(password, user.password)
    if (!isValid) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })

    return NextResponse.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
