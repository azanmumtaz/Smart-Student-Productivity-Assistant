'use client'

import { useEffect, useState } from 'react'
import { Card } from '../../components/Card'
import { useAuth } from '@/context/AuthContext'

interface Analytics {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  pendingTasks: number;
  completionRate: number;
  byPriority: { high: number; medium: number; low: number };
  byType: Record<string, number>;
}

export default function AnalyticsPage() {
  const { user, authFetch, loading: authLoading } = useAuth();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading || !user) return;

    authFetch('/api/analytics')
      .then(res => res.json())
      .then(data => {
        if (data.success) setAnalytics(data.analytics);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, authLoading, authFetch]);

  if (authLoading) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto', animation: 'fadeInUp 0.5s ease-out' }}>
      <header>
        <h1 className="headline" style={{ fontSize: '2.5rem', margin: 0 }}>Analytics</h1>
        <p style={{ color: 'var(--on-surface-variant)', margin: '0.5rem 0 0 0' }}>Track your academic progress.</p>
      </header>

      {loading ? (
        <p style={{ color: 'var(--on-surface-variant)' }}>Loading analytics...</p>
      ) : !analytics ? (
        <p style={{ color: 'var(--on-surface-variant)' }}>Could not load analytics.</p>
      ) : (
        <>
          {/* Main stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {[
              { label: 'Total Tasks', value: analytics.totalTasks, color: 'var(--primary)' },
              { label: 'Completed', value: analytics.completedTasks, color: 'var(--tertiary)' },
              { label: 'Overdue', value: analytics.overdueTasks, color: analytics.overdueTasks > 0 ? 'var(--error)' : 'var(--on-surface-variant)' },
              { label: 'Completion Rate', value: `${analytics.completionRate}%`, color: 'var(--secondary)' },
            ].map((stat, i) => (
              <Card key={stat.label} style={{ animation: `fadeInUp ${0.3 + i * 0.1}s ease-out` }}>
                <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.8rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500 }}>
                  {stat.label}
                </p>
                <p className="headline" style={{ fontSize: '2rem', margin: 0, color: stat.color }}>
                  {stat.value}
                </p>
              </Card>
            ))}
          </div>

          {/* Detail cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Priority Breakdown */}
            <Card>
              <h3 style={{ margin: '0 0 1.5rem 0', fontWeight: 600, fontSize: '1rem' }}>By Priority (Pending)</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { label: 'High', value: analytics.byPriority.high, color: 'var(--error)', max: analytics.pendingTasks },
                  { label: 'Medium', value: analytics.byPriority.medium, color: 'var(--secondary)', max: analytics.pendingTasks },
                  { label: 'Low', value: analytics.byPriority.low, color: 'var(--tertiary)', max: analytics.pendingTasks },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                      <span style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)' }}>{item.label}</span>
                      <span style={{ fontSize: '0.875rem', fontWeight: 700, color: item.color }}>{item.value}</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '3px', backgroundColor: 'var(--surface-container-high)' }}>
                      <div style={{
                        height: '100%',
                        borderRadius: '3px',
                        backgroundColor: item.color,
                        width: `${item.max > 0 ? (item.value / item.max) * 100 : 0}%`,
                        transition: 'width 0.8s ease',
                        boxShadow: `0 0 8px ${item.color}40`,
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Type Breakdown */}
            <Card>
              <h3 style={{ margin: '0 0 1.5rem 0', fontWeight: 600, fontSize: '1rem' }}>By Type (All)</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {Object.entries(analytics.byType).length === 0 ? (
                  <p style={{ color: 'var(--on-surface-variant)', margin: 0 }}>No data yet</p>
                ) : (
                  Object.entries(analytics.byType).map(([type, count]) => (
                    <div key={type} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.75rem 1rem',
                      backgroundColor: 'var(--surface-container-high)',
                      borderRadius: '0.5rem',
                    }}>
                      <span style={{ textTransform: 'capitalize', fontWeight: 500, fontSize: '0.9rem' }}>{type}</span>
                      <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.1rem' }}>{count}</span>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Completion progress bar */}
          <Card>
            <h3 style={{ margin: '0 0 1rem 0', fontWeight: 600, fontSize: '1rem' }}>Overall Progress</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ flex: 1, height: '10px', borderRadius: '5px', backgroundColor: 'var(--surface-container-high)' }}>
                <div style={{
                  height: '100%',
                  borderRadius: '5px',
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  width: `${analytics.completionRate}%`,
                  transition: 'width 0.8s ease',
                  boxShadow: '0 0 12px rgba(129,140,248,0.3)',
                }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1.125rem', minWidth: '50px', color: 'var(--primary)' }}>
                {analytics.completionRate}%
              </span>
            </div>
            <p style={{ margin: '0.75rem 0 0 0', fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>
              {analytics.completedTasks} of {analytics.totalTasks} tasks completed
            </p>
          </Card>
        </>
      )}
    </div>
  )
}
