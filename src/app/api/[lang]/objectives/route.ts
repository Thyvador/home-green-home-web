import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { verifyToken } from '@/lib/auth';
import { Locale } from '@/i18n/i18n-config';

interface Objective {
    id: string;
    title: string;
    description: string;
}

export async function GET(request: Request, { params }: { params: Promise<{ lang: Locale }>}) {
    try {
        const userId = await verifyToken(request);
        if (!userId) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

    const {lang} = await params;

    const { db } = await connectToDatabase();
    const collection = db.collection('objectives');
console.log('lang', lang);

    const objectives = await collection.find()
        .map(obj => ({id: obj._id.toString(), title: obj[lang].title, description: obj[lang].description} as Objective))
        .toArray();

    return NextResponse.json(objectives);
    } catch (error) {
        console.error('GET /objectives error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}