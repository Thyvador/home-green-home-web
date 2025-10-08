import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../../lib/mongodb';
import bcrypt from 'bcryptjs';
import { ObjectId } from 'mongodb';
import { verifyToken } from '@/lib/auth';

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
      objectives: user.objectives || [],
      environment: user.environment || null,
      badges: user.badges || [],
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
    console.log('Authenticated userId:', userId);
    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    const body = await request.json();
    const {     
      password,
        newPassword,
        environment,
        objectives 
      }: 
      {
        password: string,
        newPassword: string,
        environment: string,
        objectives: Array<string> 
      } = body; 


      const user = await usersCollection.findOne({ _id: new ObjectId(userId) });
      if (!user) {
        return NextResponse.json({ message: 'User not found' }, { status: 404 });
      }

    if (newPassword) {
      if (!password) { 
        return NextResponse.json({ message: 'Current password is required to set a new password' }, { status: 400 });
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return NextResponse.json({ message: 'Current password is incorrect' }, { status: 403 });
      }
      user.password = await bcrypt.hash(newPassword, 10);
    }
    if (environment) {
      user.environment = environment;
    }
    if (objectives) {
      user.objectives = objectives;
    }
    if (body.name) {
      user.name = body.name;
    }

    // Update the user in the database

    const updatedUser = await usersCollection.updateOne(
      { _id: new ObjectId(userId) },
      { $set: { ...user } }
    );

    console.log('User update result:', updatedUser);

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('PUT /users/me error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}