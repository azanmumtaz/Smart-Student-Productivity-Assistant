import { ITask } from '@/models/Task';

/**
 * Returns tasks that are incomplete and past their deadline.
 */
export function getOverdueTasks(tasks: ITask[]): ITask[] {
  const now = new Date();
  return tasks.filter(task => !task.completed && new Date(task.deadline) < now);
}

/**
 * Returns tasks with priority === "High".
 */
export function getHighPriorityTasks(tasks: ITask[]): ITask[] {
  return tasks.filter(task => task.priority === 'High');
}

/**
 * Returns the top 5 incomplete tasks sorted by nearest deadline first.
 */
export function generateDailyPlan(tasks: ITask[]): ITask[] {
  return tasks
    .filter(task => !task.completed)
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5);
}

/**
 * Aggregates all analytics from a user's task list.
 */
export function getAnalytics(tasks: ITask[]) {
  const completed = tasks.filter(t => t.completed).length;
  const overdueTasks = getOverdueTasks(tasks);
  const highPriorityTasks = getHighPriorityTasks(tasks);
  const dailyPlan = generateDailyPlan(tasks);

  return {
    total: tasks.length,
    completed,
    pending: tasks.length - completed,
    overdue: overdueTasks.length,
    highPriority: highPriorityTasks.length,
    dailyPlan,
  };
}
