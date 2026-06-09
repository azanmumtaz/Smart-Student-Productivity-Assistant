'use client';

import { useEffect, useState } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { useAuth } from '@/context/AuthContext';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
const HOURS = Array.from({ length: 15 }, (_, i) => i + 7); // 7AM to 9PM

const TYPE_COLORS: Record<string, string> = {
  class: '#818cf8',
  lab: '#f472b6',
  study: '#34d399',
  break: '#fbbf24',
  other: '#a78bfa',
};

interface ScheduleEntry {
  _id: string;
  title: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  type: string;
  color: string;
}

export default function SchedulePage() {
  const { user, authFetch, loading: authLoading } = useAuth();
  const [entries, setEntries] = useState<ScheduleEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newEntry, setNewEntry] = useState({
    title: '',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:00',
    location: '',
    type: 'class',
  });

  const fetchEntries = async () => {
    try {
      const res = await authFetch('/api/schedule');
      const data = await res.json();
      if (data.success) setEntries(data.entries);
    } catch (error) {
      console.error('Failed to fetch schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading || !user) return;
    fetchEntries();
  }, [user, authLoading]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.title) return;

    try {
      const res = await authFetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newEntry,
          color: TYPE_COLORS[newEntry.type] || '#818cf8',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAdding(false);
        setNewEntry({ title: '', day: 'Monday', startTime: '09:00', endTime: '10:00', location: '', type: 'class' });
        fetchEntries();
      }
    } catch (error) {
      console.error('Error adding entry:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this schedule entry?')) return;
    try {
      const res = await authFetch(`/api/schedule/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setEntries(prev => prev.filter(e => e._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete entry:', error);
    }
  };

  const getEntryForSlot = (day: string, hour: number) => {
    return entries.filter(e => {
      const startHour = parseInt(e.startTime.split(':')[0]);
      const endHour = parseInt(e.endTime.split(':')[0]);
      return e.day === day && hour >= startHour && hour < endHour;
    });
  };

  const isFirstHourOfEntry = (entry: ScheduleEntry, hour: number) => {
    return parseInt(entry.startTime.split(':')[0]) === hour;
  };

  const getEntrySpan = (entry: ScheduleEntry) => {
    const startHour = parseInt(entry.startTime.split(':')[0]);
    const endHour = parseInt(entry.endTime.split(':')[0]);
    return endHour - startHour;
  };

  if (authLoading) return null;

  const todayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      animation: 'fadeInUp 0.5s ease-out',
    }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="headline" style={{ fontSize: '2.5rem', margin: 0 }}>Schedule</h1>
          <p style={{ color: 'var(--on-surface-variant)', margin: '0.5rem 0 0 0' }}>
            Your weekly timetable
          </p>
        </div>
        <Button variant="primary" onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? 'Cancel' : '+ Add Entry'}
        </Button>
      </header>

      {/* Add entry form */}
      {isAdding && (
        <Card glass style={{ padding: '1.5rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Add Schedule Entry</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input
              label="Title"
              value={newEntry.title}
              onChange={e => setNewEntry({ ...newEntry, title: e.target.value })}
              required
              placeholder="e.g. Physics Lecture"
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>Day</label>
                <select
                  value={newEntry.day}
                  onChange={e => setNewEntry({ ...newEntry, day: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--outline-variant)',
                    background: 'var(--surface-container-low)',
                    color: 'var(--on-surface)',
                    fontFamily: 'inherit',
                  }}
                >
                  {DAYS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>Start Time</label>
                <input
                  type="time"
                  value={newEntry.startTime}
                  onChange={e => setNewEntry({ ...newEntry, startTime: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--outline-variant)',
                    background: 'var(--surface-container-low)',
                    color: 'var(--on-surface)',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>End Time</label>
                <input
                  type="time"
                  value={newEntry.endTime}
                  onChange={e => setNewEntry({ ...newEntry, endTime: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--outline-variant)',
                    background: 'var(--surface-container-low)',
                    color: 'var(--on-surface)',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                label="Location"
                value={newEntry.location}
                onChange={e => setNewEntry({ ...newEntry, location: e.target.value })}
                placeholder="e.g. Room 301"
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>Type</label>
                <select
                  value={newEntry.type}
                  onChange={e => setNewEntry({ ...newEntry, type: e.target.value })}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--outline-variant)',
                    background: 'var(--surface-container-low)',
                    color: 'var(--on-surface)',
                    fontFamily: 'inherit',
                  }}
                >
                  <option value="class">Class</option>
                  <option value="lab">Lab</option>
                  <option value="study">Study</option>
                  <option value="break">Break</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button type="submit" variant="primary">Save Entry</Button>
            </div>
          </form>
        </Card>
      )}

      {/* Legend */}
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {Object.entries(TYPE_COLORS).map(([type, color]) => (
          <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '12px',
              height: '12px',
              borderRadius: '3px',
              backgroundColor: color,
            }} />
            <span style={{
              fontSize: '0.8rem',
              color: 'var(--on-surface-variant)',
              textTransform: 'capitalize',
            }}>{type}</span>
          </div>
        ))}
      </div>

      {/* Weekly grid */}
      {loading ? (
        <p style={{ color: 'var(--on-surface-variant)' }}>Loading schedule...</p>
      ) : (
        <div style={{
          overflowX: 'auto',
          borderRadius: '1rem',
          border: '1px solid var(--outline-variant)',
          backgroundColor: 'var(--surface-container-low)',
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            minWidth: '800px',
          }}>
            <thead>
              <tr>
                <th style={{
                  padding: '1rem 0.75rem',
                  textAlign: 'left',
                  fontSize: '0.75rem',
                  color: 'var(--on-surface-variant)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  borderBottom: '1px solid var(--outline-variant)',
                  width: '60px',
                }}>
                  Time
                </th>
                {DAYS.map(day => (
                  <th key={day} style={{
                    padding: '1rem 0.5rem',
                    textAlign: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: day === todayName ? 'var(--primary)' : 'var(--on-surface-variant)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    borderBottom: '1px solid var(--outline-variant)',
                    backgroundColor: day === todayName ? 'rgba(129,140,248,0.05)' : 'transparent',
                  }}>
                    {day.slice(0, 3)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HOURS.map(hour => (
                <tr key={hour}>
                  <td style={{
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.75rem',
                    color: 'var(--on-surface-variant)',
                    borderBottom: '1px solid var(--outline-variant)',
                    verticalAlign: 'top',
                    whiteSpace: 'nowrap',
                  }}>
                    {hour > 12 ? `${hour - 12} PM` : hour === 12 ? '12 PM' : `${hour} AM`}
                  </td>
                  {DAYS.map(day => {
                    const slotEntries = getEntryForSlot(day, hour);
                    const firstEntry = slotEntries.find(e => isFirstHourOfEntry(e, hour));

                    return (
                      <td key={`${day}-${hour}`} style={{
                        padding: '2px',
                        borderBottom: '1px solid var(--outline-variant)',
                        borderLeft: '1px solid var(--outline-variant)',
                        height: '48px',
                        verticalAlign: 'top',
                        backgroundColor: day === todayName ? 'rgba(129,140,248,0.03)' : 'transparent',
                        position: 'relative',
                      }}>
                        {firstEntry && (
                          <div
                            onClick={() => handleDelete(firstEntry._id)}
                            style={{
                              backgroundColor: `${firstEntry.color || TYPE_COLORS[firstEntry.type]}20`,
                              borderLeft: `3px solid ${firstEntry.color || TYPE_COLORS[firstEntry.type]}`,
                              borderRadius: '0.25rem',
                              padding: '0.25rem 0.4rem',
                              height: `${getEntrySpan(firstEntry) * 48 - 4}px`,
                              cursor: 'pointer',
                              overflow: 'hidden',
                              transition: 'all 0.2s ease',
                              position: 'relative',
                              zIndex: 2,
                            }}
                            title={`${firstEntry.title} — Click to delete`}
                          >
                            <p style={{
                              margin: 0,
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              color: firstEntry.color || TYPE_COLORS[firstEntry.type],
                              lineHeight: 1.2,
                            }}>
                              {firstEntry.title}
                            </p>
                            {firstEntry.location && (
                              <p style={{
                                margin: '1px 0 0 0',
                                fontSize: '0.6rem',
                                color: 'var(--on-surface-variant)',
                                lineHeight: 1.2,
                              }}>
                                📍 {firstEntry.location}
                              </p>
                            )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* List view for mobile */}
      {!loading && entries.length === 0 && (
        <Card style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.125rem', color: 'var(--on-surface-variant)', margin: 0 }}>
            📅 No schedule entries yet. Add your classes and study sessions!
          </p>
        </Card>
      )}
    </div>
  );
}
