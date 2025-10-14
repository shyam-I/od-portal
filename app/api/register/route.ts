import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import User from "@/model/user"

export async function POST(req: Request) {
  try {
    const { name, email, password, role } = await req.json()
    await connectDB()

    const existingUser = await User.findOne({ email })
    if (existingUser)
      return NextResponse.json({ error: "User already exists" }, { status: 400 })

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    })

    return NextResponse.json({
      user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
