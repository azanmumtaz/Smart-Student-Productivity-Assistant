import { ITask } from '../models/Task';

// --- Priority Calculation ---

export function calculatePriority(deadlineDate: Date | string): 'High' | 'Medium' | 'Low' {
  const now = new Date();
  const deadline = new Date(deadlineDate);
  const timeDiff = deadline.getTime() - now.getTime();
  const hoursRemaining = timeDiff / (1000 * 60 * 60);

  if (hoursRemaining < 24) {
    return 'High';
  } else if (hoursRemaining < 72) {
    return 'Medium';
  } else {
    return 'Low';
  }
}

// --- Overdue Detection ---

export function isOverdue(task: any): boolean {
  if (task.completed) return false;
  const now = new Date();
  const deadline = new Date(task.deadline);
  return deadline < now;
}

// --- Focus Tasks (urgent + high priority for today) ---

export function getFocusTasks(tasks: any[]): any[] {
  const now = new Date();
  const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

  return tasks
    .filter(task => {
      if (task.completed) return false;
      const deadline = new Date(task.deadline);
      // Overdue or due today, and High/Medium priority
      return (deadline <= todayEnd) && (task.priority === 'High' || task.priority === 'Medium');
    })
    .sort((a, b) => {
      // High priority first, then by deadline
      const priorityWeight: Record<string, number> = { High: 0, Medium: 1, Low: 2 };
      const pDiff = priorityWeight[a.priority] - priorityWeight[b.priority];
      if (pDiff !== 0) return pDiff;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
}

// --- Daily Planner Generator ---

export interface DailyPlan {
  focusTasks: any[];
  secondaryTasks: any[];
  overdueTasks: any[];
  completedToday: any[];
}

export function generateDailyPlan(tasks: any[]): DailyPlan {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

  const priorityWeight: Record<string, number> = { High: 0, Medium: 1, Low: 2 };

  // Overdue tasks (deadline passed, not completed)
  const overdueTasks = tasks
    .filter(t => !t.completed && new Date(t.deadline) < todayStart)
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  // Tasks due today (not completed)
  const todayTasks = tasks
    .filter(t => {
      if (t.completed) return false;
      const d = new Date(t.deadline);
      return d >= todayStart && d <= todayEnd;
    })
    .sort((a, b) => {
      const pDiff = priorityWeight[a.priority] - priorityWeight[b.priority];
      if (pDiff !== 0) return pDiff;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });

  // Focus tasks: overdue + high/medium priority due today (max 5)
  const focusTasks = [
    ...overdueTasks.slice(0, 3),
    ...todayTasks.filter(t => t.priority === 'High' || t.priority === 'Medium'),
  ].slice(0, 5);

  // Secondary tasks: remaining today tasks + upcoming within 3 days
  const threeDaysLater = new Date(todayEnd.getTime() + 3 * 24 * 60 * 60 * 1000);
  const secondaryTasks = tasks
    .filter(t => {
      if (t.completed) return false;
      const d = new Date(t.deadline);
      const isFocus = focusTasks.some(f => f._id.toString() === t._id.toString());
      return !isFocus && d >= todayStart && d <= threeDaysLater;
    })
    .sort((a, b) => {
      const pDiff = priorityWeight[a.priority] - priorityWeight[b.priority];
      if (pDiff !== 0) return pDiff;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });

  // Completed today
  const completedToday = tasks.filter(t => {
    if (!t.completed) return false;
    const updated = new Date(t.updatedAt);
    return updated >= todayStart && updated <= todayEnd;
  });

  return { focusTasks, secondaryTasks, overdueTasks, completedToday };
}

// --- Analytics ---

export interface TaskAnalytics {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  pendingTasks: number;
  completionRate: number;
  byPriority: { high: number; medium: number; low: number };
  byType: Record<string, number>;
}

export function getAnalytics(tasks: any[]): TaskAnalytics {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const overdueTasks = tasks.filter(t => isOverdue(t)).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const byPriority = {
    high: tasks.filter(t => t.priority === 'High' && !t.completed).length,
    medium: tasks.filter(t => t.priority === 'Medium' && !t.completed).length,
    low: tasks.filter(t => t.priority === 'Low' && !t.completed).length,
  };

  const byType: Record<string, number> = {};
  tasks.forEach(t => {
    byType[t.type] = (byType[t.type] || 0) + 1;
  });

  return { totalTasks, completedTasks, overdueTasks, pendingTasks, completionRate, byPriority, byType };
}
