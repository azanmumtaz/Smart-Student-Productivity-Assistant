'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { FocusPulse } from '../components/FocusPulse'
import { useAuth } from '@/context/AuthContext'

export default function Dashboard() {
  const { user, authFetch, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading || !user) return;
    
    authFetch('/api/tasks')
      .then(res => res.json())
      .then(data => {
        if (data.success) setTasks(data.tasks);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [authFetch, user, authLoading]);

  const today = new Date();
  const todayTasks = tasks.filter(t => {
    const d = new Date(t.deadline);
    return d.getDate() === today.getDate() &&
           d.getMonth() === today.getMonth() &&
           d.getFullYear() === today.getFullYear();
  });

  const completedToday = todayTasks.filter(t => t.completed);
  const pendingToday = todayTasks.filter(t => !t.completed);
  const overdue = tasks.filter(t => !t.completed && new Date(t.deadline) < today);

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

  const hour = today.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  if (authLoading) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', maxWidth: '1200px', margin: '0 auto', animation: 'fadeInUp 0.5s ease-out' }}>
      <header>
        <h1 className="headline" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          {greeting},{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {user?.name?.split(' ')[0] || 'Scholar'}
          </span>
        </h1>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.1rem', margin: 0 }}>
          {loading ? 'Loading...' : `You have ${pendingToday.length} task${pendingToday.length !== 1 ? 's' : ''} due today${overdue.length > 0 ? ` and ${overdue.length} overdue` : ''}.`}
        </p>
      </header>

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Due Today', value: pendingToday.length, color: 'var(--primary)' },
          { label: 'Completed', value: completedToday.length, color: 'var(--tertiary)' },
          { label: 'Overdue', value: overdue.length, color: overdue.length > 0 ? 'var(--error)' : 'var(--on-surface-variant)' },
          { label: 'Total', value: tasks.length, color: 'var(--secondary)' },
        ].map((stat, i) => (
          <Card key={stat.label} style={{ animation: `fadeInUp ${0.3 + i * 0.1}s ease-out` }}>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500 }}>
              {stat.label}
            </p>
            <p className="headline" style={{ margin: 0, fontSize: '2rem', color: stat.color }}>
              {loading ? '—' : stat.value}
            </p>
          </Card>
        ))}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 className="headline" style={{ fontSize: '1.25rem', margin: 0 }}>Today&apos;s Tasks</h2>
              <Link href="/tasks" style={{ color: 'var(--primary)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}>
                View All →
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {loading ? (
                <p style={{ color: 'var(--on-surface-variant)' }}>Loading tasks...</p>
              ) : pendingToday.length === 0 && completedToday.length === 0 ? (
                <p style={{ color: 'var(--on-surface-variant)', textAlign: 'center', padding: '1.5rem 0' }}>
                  ✨ No tasks for today. Add some from the Tasks page!
                </p>
              ) : (
                <>
                  {pendingToday.map(task => (
                    <div key={task._id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.875rem 1rem',
                      backgroundColor: 'var(--surface-container-high)',
                      borderRadius: '0.75rem',
                      borderLeft: `3px solid ${task.priority === 'High' ? 'var(--error)' : task.priority === 'Medium' ? 'var(--secondary)' : 'var(--tertiary)'}`,
                      transition: 'all 0.2s ease',
                    }}>
                      <div>
                        <h3 style={{ margin: '0 0 0.2rem 0', fontWeight: 600, fontSize: '0.95rem' }}>{task.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>
                          <span style={{
                            color: task.priority === 'High' ? 'var(--error)' : task.priority === 'Medium' ? 'var(--secondary)' : 'var(--tertiary)',
                            fontWeight: 600,
                          }}>
                            {task.priority}
                          </span>
                          {' '}• {task.type}
                        </p>
                      </div>
                      <Button variant="secondary" onClick={() => handleToggle(task._id)}>Done</Button>
                    </div>
                  ))}
                  {completedToday.map(task => (
                    <div key={task._id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.875rem 1rem',
                      backgroundColor: 'var(--surface-container-high)',
                      borderRadius: '0.75rem',
                      opacity: 0.5,
                      borderLeft: '3px solid var(--tertiary)',
                    }}>
                      <div>
                        <h3 style={{ margin: '0 0 0.2rem 0', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'line-through' }}>{task.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>Completed ✓</p>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem' }}>
            <h2 className="headline" style={{ fontSize: '1.125rem', alignSelf: 'flex-start', margin: 0 }}>Focus Session</h2>
            <FocusPulse time="25:00" label="Pomodoro" />
            <Link href="/focus" style={{ width: '100%', textDecoration: 'none' }}>
              <Button variant="primary" style={{ width: '100%', padding: '0.875rem' }}>Start Session</Button>
            </Link>
          </Card>
          
          <Card style={{
            background: 'linear-gradient(135deg, rgba(129,140,248,0.08), rgba(167,139,250,0.05))',
            border: '1px solid rgba(129,140,248,0.15)',
          }}>
            <h2 className="headline" style={{ fontSize: '1.125rem', margin: '0 0 1rem 0' }}>Daily Summary</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Tasks Completed', value: `${completedToday.length} / ${todayTasks.length}`, color: 'var(--tertiary)' },
                { label: 'Total Tasks', value: tasks.length, color: 'var(--primary)' },
                { label: 'Overdue', value: overdue.length, color: overdue.length > 0 ? 'var(--error)' : 'var(--on-surface-variant)' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBottom: i < 2 ? '0.75rem' : 0,
                  borderBottom: i < 2 ? '1px solid var(--outline-variant)' : 'none',
                }}>
                  <span style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>{item.label}</span>
                  <span style={{ fontWeight: 700, color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
