import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  // In a real application, you would save the user to a database
  console.log('Registering user:', body);
  return NextResponse.json({ message: 'User registered successfully' });
}
