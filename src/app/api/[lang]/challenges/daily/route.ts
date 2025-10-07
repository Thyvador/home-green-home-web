import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '../../../../lib/mongodb';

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
    const challengesCollection = db.collection('challenges');

    // In a real application, you would fetch the user's daily challenge from MongoDB
    // based on the user ID and current date, potentially from a user-specific dailyChallenges collection.
    // For now, we'll just return a random challenge.
    const challenges = await challengesCollection.aggregate([{ $sample: { size: 1 } }]).toArray();

    if (challenges.length === 0) {
      return NextResponse.json({ message: 'No daily challenge found' }, { status: 404 });
    }

    return NextResponse.json(challenges[0]);
  } catch (error) {
    console.error('GET /challenges/daily error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}