import { connectDB } from "@/lib/mongodb"
import User from "@/model/user"
import bcrypt from "bcryptjs"

async function seed() {
  await connectDB()

  const users = [
    {
      name: "John Student",
      email: "student1@example.com",
      password: await bcrypt.hash("123456", 10),
      role: "student",
    },
    {
      name: "Mary Staff",
      email: "staff1@example.com",
      password: await bcrypt.hash("123456", 10),
      role: "staff",
    },
    {
      name: "HOD Alice",
      email: "hod1@example.com",
      password: await bcrypt.hash("123456", 10),
      role: "hod",
    },
  ]

  for (const u of users) {
    const existing = await User.findOne({ email: u.email })
    if (!existing) await User.create(u)
  }

  console.log("Users seeded successfully")
  process.exit(0)
}

seed().catch(console.error)
