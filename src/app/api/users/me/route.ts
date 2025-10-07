import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // In a real application, you would validate the token from the Authorization header
  const user = {
    id: '1',
    email: 'test@example.com',
    name: 'Test User',
  };

  return NextResponse.json(user);
}

export async function PUT(request: Request) {
  const body = await request.json();
  // In a real application, you would update the user in the database
  console.log('Updating user:', body);
  return NextResponse.json({ message: 'User updated successfully' });
}
