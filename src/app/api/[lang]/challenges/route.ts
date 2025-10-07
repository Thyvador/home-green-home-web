import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../../lib/mongodb';

export async function GET(request: Request, { params }: { params: { lang: string } }) {
  try {
    const { searchParams } = new URL(request.url);
    const environment = searchParams.get('environment');

    const { db } = await connectToDatabase();
    const challengesCollection = db.collection('challenges');

    let query: any = {};
    if (environment && environment !== 'all') {
      query = { $or: [{ environment: environment }, { environment: 'all' }] };
    }

    const challenges = await challengesCollection.find(query).toArray();

    return NextResponse.json(challenges);
  } catch (error) {
    console.error('GET /challenges error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}