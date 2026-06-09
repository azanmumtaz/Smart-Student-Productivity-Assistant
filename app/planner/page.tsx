'use client'

import { useEffect, useState } from 'react'
import { Card } from '../../components/Card'
import { Button } from '../../components/Button'
import { useAuth } from '@/context/AuthContext'

interface DailyPlan {
  focusTasks: any[];
  secondaryTasks: any[];
  overdueTasks: any[];
  completedToday: any[];
}

export default function Planner() {
  const { user, authFetch, loading: authLoading } = useAuth();
  const [plan, setPlan] = useState<DailyPlan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading || !user) return;

    authFetch('/api/planner')
      .then(res => res.json())
      .then(data => {
        if (data.success) setPlan(data.plan);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, authLoading, authFetch]);

  const handleToggle = async (taskId: string) => {
    try {
      const res = await authFetch(`/api/tasks/${taskId}`, { method: 'PATCH' });
      const data = await res.json();
      if (data.success) {
        const planRes = await authFetch('/api/planner');
        const planData = await planRes.json();
        if (planData.success) setPlan(planData.plan);
      }
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  if (authLoading) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto', animation: 'fadeInUp 0.5s ease-out' }}>
      <header>
        <h1 className="headline" style={{ fontSize: '2.5rem', margin: 0 }}>Daily Planner</h1>
        <p style={{ color: 'var(--on-surface-variant)', margin: '0.5rem 0 0 0' }}>
          Your AI-prioritized plan for today — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </header>

      {loading ? (
        <p style={{ color: 'var(--on-surface-variant)' }}>Generating your plan...</p>
      ) : !plan ? (
        <p style={{ color: 'var(--on-surface-variant)' }}>Could not load plan.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Overdue Alert */}
          {plan.overdueTasks.length > 0 && (
            <Card style={{ backgroundColor: 'var(--error-container)', padding: '1.25rem', borderLeft: '3px solid var(--error)' }}>
              <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0 0 1rem 0', color: 'var(--error)' }}>
                ⚠ Overdue — Needs Attention
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {plan.overdueTasks.map(task => (
                  <div key={task._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>{task.title}</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--error)' }}>
                        Due {new Date(task.deadline).toLocaleDateString()} • <span style={{ textTransform: 'capitalize' }}>{task.type}</span>
                      </p>
                    </div>
                    <Button variant="secondary" onClick={() => handleToggle(task._id)}>Done</Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Focus Tasks */}
          <Card style={{
            background: 'linear-gradient(135deg, rgba(79,70,229,0.3), rgba(129,140,248,0.15))',
            border: '1px solid rgba(129,140,248,0.25)',
            padding: '1.25rem',
          }}>
            <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0 0 1rem 0', color: 'var(--primary)' }}>
              🎯 Focus Tasks — Top Priority
            </h2>
            {plan.focusTasks.length === 0 ? (
              <p style={{ opacity: 0.7, margin: 0, color: 'var(--on-surface-variant)' }}>No focus tasks for today. Great job!</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {plan.focusTasks.map(task => (
                  <div key={task._id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(129,140,248,0.15)',
                  }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>{task.title}</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>
                        {task.priority} Priority • <span style={{ textTransform: 'capitalize' }}>{task.type}</span>
                      </p>
                    </div>
                    <Button variant="secondary" onClick={() => handleToggle(task._id)}>Done</Button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Secondary Tasks */}
          {plan.secondaryTasks.length > 0 && (
            <Card style={{ padding: '1.25rem' }}>
              <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0 0 1rem 0', color: 'var(--on-surface-variant)' }}>
                📋 Also on Your Plate
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {plan.secondaryTasks.map(task => (
                  <div key={task._id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--surface-container-high)',
                    borderRadius: '0.75rem',
                  }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>{task.title}</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--on-surface-variant)' }}>
                        Due {new Date(task.deadline).toLocaleDateString()} • {task.priority}
                      </p>
                    </div>
                    <Button variant="secondary" onClick={() => handleToggle(task._id)}>Done</Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Completed Today */}
          {plan.completedToday.length > 0 && (
            <Card style={{ padding: '1.25rem', opacity: 0.7 }}>
              <h2 className="headline" style={{ fontSize: '1.1rem', margin: '0 0 1rem 0', color: 'var(--on-surface-variant)' }}>
                ✅ Completed Today
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {plan.completedToday.map(task => (
                  <p key={task._id} style={{ margin: 0, textDecoration: 'line-through', color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>
                    {task.title}
                  </p>
                ))}
              </div>
            </Card>
          )}

          {plan.focusTasks.length === 0 && plan.secondaryTasks.length === 0 && plan.overdueTasks.length === 0 && (
            <Card style={{ padding: '2.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '1.125rem', color: 'var(--on-surface-variant)', margin: 0 }}>
                🎉 Your schedule is clear! Add tasks from the Tasks page.
              </p>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
