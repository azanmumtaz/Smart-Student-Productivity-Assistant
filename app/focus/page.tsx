'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';

const WORK_DURATION = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export default function FocusPage() {
  const { loading: authLoading } = useAuth();
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(WORK_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getDuration = (m: TimerMode) => {
    if (m === 'work') return WORK_DURATION;
    if (m === 'shortBreak') return SHORT_BREAK;
    return LONG_BREAK;
  };

  const playBeep = useCallback(() => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 800;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.8);
      // Second beep
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.frequency.value = 1000;
        osc2.type = 'sine';
        gain2.gain.setValueAtTime(0.3, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.8);
      }, 300);
    } catch (e) {
      // Audio not supported
    }
  }, []);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      playBeep();
      if (mode === 'work') {
        const newSessions = sessions + 1;
        setSessions(newSessions);
        if (newSessions % 4 === 0) {
          setMode('longBreak');
          setTimeLeft(LONG_BREAK);
        } else {
          setMode('shortBreak');
          setTimeLeft(SHORT_BREAK);
        }
      } else {
        setMode('work');
        setTimeLeft(WORK_DURATION);
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, mode, sessions, playBeep]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(getDuration(mode));
  };
  const handleModeSwitch = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(getDuration(newMode));
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalDuration = getDuration(mode);
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;
  const circumference = 2 * Math.PI * 140;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const modeColors: Record<TimerMode, string> = {
    work: '#818cf8',
    shortBreak: '#34d399',
    longBreak: '#a78bfa',
  };

  const modeLabels: Record<TimerMode, string> = {
    work: 'Focus Time',
    shortBreak: 'Short Break',
    longBreak: 'Long Break',
  };

  if (authLoading) return null;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem',
      maxWidth: '600px',
      margin: '0 auto',
      animation: 'fadeInUp 0.5s ease-out',
    }}>
      <header style={{ textAlign: 'center' }}>
        <h1 className="headline" style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>
          Focus Timer
        </h1>
        <p style={{ color: 'var(--on-surface-variant)', margin: 0 }}>
          Stay in the zone with Pomodoro technique
        </p>
      </header>

      {/* Mode selector */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        padding: '0.25rem',
        borderRadius: '0.75rem',
        backgroundColor: 'var(--surface-container-low)',
      }}>
        {(['work', 'shortBreak', 'longBreak'] as TimerMode[]).map(m => (
          <button
            key={m}
            onClick={() => handleModeSwitch(m)}
            style={{
              padding: '0.625rem 1.25rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: mode === m ? modeColors[m] : 'transparent',
              color: mode === m ? '#ffffff' : 'var(--on-surface-variant)',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: 'inherit',
            }}
          >
            {m === 'work' ? 'Focus' : m === 'shortBreak' ? 'Short Break' : 'Long Break'}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <div style={{
        position: 'relative',
        width: '320px',
        height: '320px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <svg width="320" height="320" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
          {/* Background ring */}
          <circle
            cx="160" cy="160" r="140"
            fill="none"
            stroke="var(--surface-container-high)"
            strokeWidth="8"
          />
          {/* Progress ring */}
          <circle
            cx="160" cy="160" r="140"
            fill="none"
            stroke={modeColors[mode]}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 1s linear',
              filter: `drop-shadow(0 0 8px ${modeColors[mode]}60)`,
            }}
          />
        </svg>
        {/* Inner glow */}
        <div style={{
          position: 'absolute',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${modeColors[mode]}08 0%, transparent 70%)`,
        }} />
        <div style={{
          textAlign: 'center',
          zIndex: 1,
        }}>
          <p style={{
            fontSize: '4rem',
            fontWeight: 700,
            margin: 0,
            fontFamily: 'var(--font-manrope)',
            letterSpacing: '0.05em',
            color: 'var(--on-surface)',
          }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </p>
          <p style={{
            fontSize: '0.875rem',
            color: modeColors[mode],
            margin: '0.25rem 0 0 0',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
          }}>
            {modeLabels[mode]}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button
          onClick={handleReset}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: '1px solid var(--outline-variant)',
            background: 'transparent',
            color: 'var(--on-surface-variant)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            transition: 'all 0.2s ease',
            fontFamily: 'inherit',
          }}
          title="Reset"
        >
          ↺
        </button>
        <button
          onClick={isRunning ? handlePause : handleStart}
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            border: 'none',
            background: modeColors[mode],
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: 700,
            transition: 'all 0.2s ease',
            boxShadow: `0 4px 20px ${modeColors[mode]}40`,
            fontFamily: 'inherit',
          }}
        >
          {isRunning ? '⏸' : '▶'}
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            if (mode === 'work') {
              handleModeSwitch('shortBreak');
            } else {
              handleModeSwitch('work');
            }
          }}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: '1px solid var(--outline-variant)',
            background: 'transparent',
            color: 'var(--on-surface-variant)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            transition: 'all 0.2s ease',
            fontFamily: 'inherit',
          }}
          title="Skip"
        >
          ⏭
        </button>
      </div>

      {/* Session counter */}
      <div style={{
        display: 'flex',
        gap: '1.5rem',
        padding: '1.25rem 2rem',
        borderRadius: '1rem',
        backgroundColor: 'var(--surface-container-low)',
        border: '1px solid var(--outline-variant)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: modeColors.work }}>
            {sessions}
          </p>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Sessions
          </p>
        </div>
        <div style={{ width: '1px', backgroundColor: 'var(--outline-variant)' }} />
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: modeColors.shortBreak }}>
            {Math.round(sessions * 25)}
          </p>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Minutes
          </p>
        </div>
        <div style={{ width: '1px', backgroundColor: 'var(--outline-variant)' }} />
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: modeColors.longBreak }}>
            {Math.floor(sessions / 4)}
          </p>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Cycles
          </p>
        </div>
      </div>

      {/* Tips */}
      <div style={{
        padding: '1.25rem',
        borderRadius: '0.75rem',
        backgroundColor: `${modeColors[mode]}10`,
        border: `1px solid ${modeColors[mode]}20`,
        maxWidth: '400px',
        textAlign: 'center',
      }}>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>
          {mode === 'work'
            ? '💡 Focus on a single task. Avoid multitasking for maximum productivity.'
            : mode === 'shortBreak'
            ? '☕ Stand up, stretch, or grab a drink. Your brain needs recovery.'
            : '🌿 Take a longer rest. Walk around or do something refreshing.'}
        </p>
      </div>
    </div>
  );
}
