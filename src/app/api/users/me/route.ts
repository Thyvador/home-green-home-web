import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../../lib/mongodb';
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

interface JwtPayload {
  userId: string;
  email: string;
}

async function verifyToken(request: Request): Promise<string | null> {
  const authorizationHeader = request.headers.get('Authorization');
  if (!authorizationHeader) {
    return null;
  }

  const token = authorizationHeader.split(' ')[1];
  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded.userId;
  } catch (error) {
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const userId = await verifyToken(request);
    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ _id: new ObjectId(userId) });

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const userResponse = {
      id: user._id.toString(),
      email: user.email,
      name: user.name || '',
    };

    return NextResponse.json(userResponse);
  } catch (error) {
    console.error('GET /users/me error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const userId = await verifyToken(request);
    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    const body = await request.json();
    const { name } = body; // Only allow updating name for now

    await usersCollection.updateOne(
      { _id: new ObjectId(userId) },
      { $set: { name } }
    );

    return NextResponse.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('PUT /users/me error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}