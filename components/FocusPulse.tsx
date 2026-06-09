import React from 'react';
import styles from './FocusPulse.module.css';

interface FocusPulseProps {
  time: string;
  label?: string;
}

export function FocusPulse({ time, label = "Focusing" }: FocusPulseProps) {
  return (
    <div className={styles.pulseContainer}>
      <div className={styles.pulseRing}></div>
      <div className={styles.pulseContent}>
        <p>{time}</p>
        <div className={styles.pulseLabel}>{label}</div>
      </div>
    </div>
  );
}
