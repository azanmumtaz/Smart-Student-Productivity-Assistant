'use client';

import { useEffect, useState } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useAuth } from '@/context/AuthContext';

export default function Tasks() {
  const { user, authFetch, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', type: 'assignment', deadline: '', priority: '' });

  const fetchTasks = async () => {
    try {
      const res = await authFetch('/api/tasks');
      const data = await res.json();
      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading || !user) return;
    fetchTasks();
  }, [user, authLoading]);

  const now = new Date();

  const overdue = tasks.filter(t => {
    return !t.completed && new Date(t.deadline) < now;
  });

  const dueToday = tasks.filter(t => {
    const deadline = new Date(t.deadline);
    return deadline.getDate() === now.getDate() &&
           deadline.getMonth() === now.getMonth() &&
           deadline.getFullYear() === now.getFullYear() &&
           !t.completed;
  });

  const upcoming = tasks.filter(t => {
    const deadline = new Date(t.deadline);
    const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    return deadline > todayEnd && !t.completed;
  });

  const completed = tasks.filter(t => t.completed);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.deadline) return;

    try {
      const payload: any = {
        title: newTask.title,
        type: newTask.type,
        deadline: newTask.deadline,
      };
      if (newTask.priority) {
        payload.priority = newTask.priority;
      }

      const res = await authFetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setIsAdding(false);
        setNewTask({ title: '', type: 'assignment', deadline: '', priority: '' });
        fetchTasks();
      } else {
        alert(data.error || 'Failed to add task');
      }
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Error adding task');
    }
  };

  const handleToggle = async (taskId: string) => {
    try {
      const res = await authFetch(`/api/tasks/${taskId}`, { method: 'PATCH' });
      const data = await res.json();
      if (data.success) {
        setTasks(prev => prev.map(t => t._id === taskId ? data.task : t));
      }
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  const handleDelete = async (taskId: string) => {
    if (!confirm('Delete this task?')) return;
    try {
      const res = await authFetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setTasks(prev => prev.filter(t => t._id !== taskId));
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  if (authLoading) return null;

  const priorityColor = (p: string) =>
    p === 'High' ? 'var(--error)' : p === 'Medium' ? 'var(--secondary)' : 'var(--tertiary)';

  const selectStyle: React.CSSProperties = {
    padding: '0.75rem',
    borderRadius: '0.75rem',
    border: '1px solid var(--outline-variant)',
    background: 'var(--surface-container-low)',
    color: 'var(--on-surface)',
    fontFamily: 'inherit',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  const TaskCard = ({ task, actionLabel, onAction, showDelete = false }: { task: any; actionLabel: string; onAction: () => void; showDelete?: boolean }) => (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 1.25rem',
      backgroundColor: 'var(--surface-container-low)',
      borderRadius: '0.75rem',
      border: '1px solid var(--outline-variant)',
      borderLeft: `3px solid ${priorityColor(task.priority)}`,
      transition: 'all 0.2s ease',
    }}>
      <div>
        <h3 style={{
          margin: '0 0 0.3rem 0',
          fontSize: '0.95rem',
          textDecoration: task.completed ? 'line-through' : 'none',
          opacity: task.completed ? 0.6 : 1,
        }}>{task.title}</h3>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>
          {new Date(task.deadline).toLocaleDateString()} •{' '}
          <span style={{ textTransform: 'capitalize' }}>{task.type}</span> •{' '}
          <span style={{ color: priorityColor(task.priority), fontWeight: 600 }}>{task.priority}</span>
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
        <Button variant="secondary" onClick={onAction}>{actionLabel}</Button>
        {showDelete && (
          <Button variant="tertiary" onClick={() => handleDelete(task._id)} style={{ color: 'var(--error)' }}>✕</Button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto', animation: 'fadeInUp 0.5s ease-out' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="headline" style={{ fontSize: '2.5rem', margin: 0 }}>Tasks</h1>
          <p style={{ color: 'var(--on-surface-variant)', margin: '0.5rem 0 0 0' }}>Manage your academic load.</p>
        </div>
        <Button variant="primary" onClick={() => setIsAdding(!isAdding)} >
          {isAdding ? 'Cancel' : '+ Add Task'}
        </Button>
      </header>

      {isAdding && (
        <Card glass style={{ padding: '1.5rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Add New Task</h3>
          <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input 
              label="Title" 
              value={newTask.title} 
              onChange={e => setNewTask({...newTask, title: e.target.value})} 
              required 
              placeholder="e.g. History Essay"
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>Type</label>
                <select 
                  value={newTask.type} 
                  onChange={e => setNewTask({...newTask, type: e.target.value})}
                  style={selectStyle}
                >
                  <option value="assignment">Assignment</option>
                  <option value="quiz">Quiz</option>
                  <option value="exam">Exam</option>
                  <option value="hobby">Hobby</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>Priority</label>
                <select 
                  value={newTask.priority} 
                  onChange={e => setNewTask({...newTask, priority: e.target.value})}
                  style={selectStyle}
                >
                  <option value="">Auto (by deadline)</option>
                  <option value="High">🔴 High</option>
                  <option value="Medium">🟡 Medium</option>
                  <option value="Low">🟢 Low</option>
                </select>
              </div>
              <Input 
                label="Deadline" 
                type="date" 
                value={newTask.deadline} 
                onChange={e => setNewTask({...newTask, deadline: e.target.value})} 
                required 
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button type="submit" variant="primary">Save Task</Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <p style={{ color: 'var(--on-surface-variant)' }}>Loading tasks...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {overdue.length > 0 && (
            <>
              <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0.5rem 0 0 0', color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>⚠</span> Overdue
                <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--on-surface-variant)' }}>({overdue.length})</span>
              </h2>
              {overdue.map(task => (
                <TaskCard key={task._id} task={task} actionLabel="Done" onAction={() => handleToggle(task._id)} showDelete />
              ))}
            </>
          )}

          <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0.5rem 0 0 0', color: 'var(--on-surface-variant)' }}>
            Due Today <span style={{ fontSize: '0.8rem', fontWeight: 400 }}>({dueToday.length})</span>
          </h2>
          {dueToday.length === 0 && <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>No tasks due today!</p>}
          {dueToday.map(task => (
            <TaskCard key={task._id} task={task} actionLabel="Done" onAction={() => handleToggle(task._id)} showDelete />
          ))}

          <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0.5rem 0 0 0', color: 'var(--on-surface-variant)' }}>
            Upcoming <span style={{ fontSize: '0.8rem', fontWeight: 400 }}>({upcoming.length})</span>
          </h2>
          {upcoming.length === 0 && <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>No upcoming tasks!</p>}
          {upcoming.map(task => (
            <TaskCard key={task._id} task={task} actionLabel="Start" onAction={() => handleToggle(task._id)} showDelete />
          ))}

          {completed.length > 0 && (
            <>
              <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0.5rem 0 0 0', color: 'var(--on-surface-variant)' }}>
                Completed <span style={{ fontSize: '0.8rem', fontWeight: 400 }}>({completed.length})</span>
              </h2>
              {completed.map(task => (
                <TaskCard key={task._id} task={task} actionLabel="Undo" onAction={() => handleToggle(task._id)} showDelete />
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
