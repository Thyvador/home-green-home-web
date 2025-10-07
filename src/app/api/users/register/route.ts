import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../../lib/mongodb';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    console.log('Register API: Request received.');
    const { email, password } = await request.json();
    console.log('Register API: Parsed body - Email:', email);

    if (!email || !password) {
      console.log('Register API: Missing email or password.');
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    // Check if user already exists
    console.log('Register API: Checking for existing user with email:', email);
    const existingUser = await usersCollection.findOne({ email });

    if (existingUser) {
      console.log('Register API: User with this email already exists.');
      return NextResponse.json({ message: 'User with this email already exists' }, { status: 400 });
    }
    console.log('Register API: User does not exist, proceeding with registration.');

    console.log('Register API: Hashing password.');
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Register API: Password hashed.');

    console.log('Register API: Inserting user into MongoDB.');
    const result = await usersCollection.insertOne({
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });
    console.log('Register API: User successfully inserted into MongoDB with ID:', result.insertedId);

    return NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
  } catch (error) {
    console.error('Register API: Registration error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
