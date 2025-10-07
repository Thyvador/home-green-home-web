import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../../lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: Request, { params }: { params: { lang: string, id: string } }) {
  try {
    const { id } = params;

    const { db } = await connectToDatabase();
    const challengesCollection = db.collection('challenges');

    const challenge = await challengesCollection.findOne({ _id: new ObjectId(id) });

    if (!challenge) {
      return NextResponse.json({ message: 'Challenge not found' }, { status: 404 });
    }

    return NextResponse.json(challenge);
  } catch (error) {
    console.error('GET /challenges/[id] error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}