import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  // In a real application, you would check the credentials against a database
  console.log('Logging in user:', body);

  const user = {
    id: '1',
    email: body.email,
    name: 'Test User',
  };

  const token = 'mock-jwt-token';

  return NextResponse.json({ user, token });
}
