import { NextResponse } from 'next/server';
import connectDB from '@/lib/dbconnect';
import User from '@/model/user';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, email, password, role } = await req.json();

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword, role });

    return NextResponse.json({ message: 'User registered successfully', user: newUser });
  } catch (error) {
    return NextResponse.json({ message: 'Error registering user', error }, { status: 500 });
  }
}
