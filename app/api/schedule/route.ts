import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Schedule from '@/models/Schedule';
import { getAuthUser } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const userId = getAuthUser(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const entries = await Schedule.find({ userId }).sort({ day: 1, startTime: 1 });

    return NextResponse.json({ success: true, entries }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch schedule' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const userId = getAuthUser(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const body = await request.json();
    const { title, day, startTime, endTime, location, type, color } = body;

    if (!title || !day || !startTime || !endTime) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: title, day, startTime, endTime' },
        { status: 400 }
      );
    }

    const entry = await Schedule.create({
      title,
      day,
      startTime,
      endTime,
      location: location || '',
      type: type || 'class',
      color: color || '#818cf8',
      userId,
    });

    return NextResponse.json({ success: true, entry }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create schedule entry' },
      { status: 500 }
    );
  }
}
