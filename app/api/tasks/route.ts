import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Task from '@/models/Task';
import { calculatePriority } from '@/services/taskService';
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
    
    // Return only this user's tasks, sorted by deadline
    const tasks = await Task.find({ userId }).sort({ deadline: 1 });
    
    return NextResponse.json({ success: true, tasks }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch tasks' },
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
    const { title, type, deadline, priority: userPriority } = body;
    
    if (!title || !type || !deadline) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: title, type, deadline' },
        { status: 400 }
      );
    }
    
    // Use user-provided priority if valid, otherwise auto-calculate
    const validPriorities = ['High', 'Medium', 'Low'];
    const priority = validPriorities.includes(userPriority) ? userPriority : calculatePriority(deadline);
    
    // Create new Task with userId
    const newTask = await Task.create({
      title,
      type,
      deadline: new Date(deadline),
      priority,
      completed: false,
      userId,
    });
    
    return NextResponse.json({ success: true, task: newTask }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create task' },
      { status: 500 }
    );
  }
}
