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

export async function POST(request: Request, { params }: { params: { lang: string } }) {
  try {
    const userId = await verifyToken(request);
    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { challengeId } = await request.json();

    if (!challengeId) {
      return NextResponse.json({ message: 'Challenge ID is required' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');
    const challengesCollection = db.collection('challenges');

    // 1. Check if the challenge exists and is valid.
    const challenge = await challengesCollection.findOne({ _id: new ObjectId(challengeId) });
    if (!challenge) {
      return NextResponse.json({ message: 'Challenge not found' }, { status: 400 });
    }

    // 2. Update the user's progress (score, completed challenges).
    const userUpdateResult = await usersCollection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $addToSet: { completedChallenges: new ObjectId(challengeId) }, // Add challenge to completed list
        $inc: { score: challenge.points || 0 }, // Increment score
      }
    );

    if (userUpdateResult.modifiedCount === 0) {
      // User might have already completed the challenge or user not found
      const user = await usersCollection.findOne({ _id: new ObjectId(userId), completedChallenges: new ObjectId(challengeId) });
      if (user) {
        return NextResponse.json({ status: 'info', message: 'Challenge already completed.' });
      }
      return NextResponse.json({ message: 'User not found or challenge not applicable' }, { status: 400 });
    }

    // 3. Award badges if applicable (mock for now)
    const badgesAwarded: string[] = [];
    if ((await usersCollection.findOne({ _id: new ObjectId(userId) }))?.score > 100) {
      badgesAwarded.push('eco-master');
    }

    const response = {
      status: 'success',
      message: `Bravo ! Vous avez gagné ${challenge.points || 0} points pour le défi ${challenge.name}.`,
      badgesAwarded,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('POST /challenges/complete error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}