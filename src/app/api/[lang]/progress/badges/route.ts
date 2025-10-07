import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '../../../../lib/mongodb';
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

export async function GET(request: Request, { params }: { params: { lang: string } }) {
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

    // Assuming badges are stored as an array in the user document
    const badges = user.badges || [];

    return NextResponse.json({ badges });
  } catch (error) {
    console.error('GET /progress/badges error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}