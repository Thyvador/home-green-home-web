import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../../lib/mongodb';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const AUTH_TOKEN_SECRET = process.env.AUTH_TOKEN_SECRET ;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;

export async function POST(request: Request) {
  if (!AUTH_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
    return NextResponse.json({ message: 'Server configuration error' }, { status: 500 });
  }
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ email });

    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Generate JWT tokens
    const authToken = jwt.sign({ userId: user._id.toString(), email: user.email }, AUTH_TOKEN_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ userId: user._id.toString() }, REFRESH_TOKEN_SECRET, { expiresIn: '7d' });

    const userResponse = {
      id: user._id.toString(),
      email: user.email,
      name: user.name || '',
    };

    return NextResponse.json({ user: userResponse, authToken, refreshToken });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}