import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Schedule from '@/models/Schedule';
import { getAuthUser } from '@/lib/auth';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = getAuthUser(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const { id } = await params;
    const body = await request.json();

    const entry = await Schedule.findOneAndUpdate(
      { _id: id, userId },
      { $set: body },
      { new: true }
    );

    if (!entry) {
      return NextResponse.json(
        { success: false, error: 'Schedule entry not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, entry }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update entry' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = getAuthUser(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    const { id } = await params;

    const entry = await Schedule.findOneAndDelete({ _id: id, userId });
    if (!entry) {
      return NextResponse.json(
        { success: false, error: 'Schedule entry not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Entry deleted' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete entry' },
      { status: 500 }
    );
  }
}
