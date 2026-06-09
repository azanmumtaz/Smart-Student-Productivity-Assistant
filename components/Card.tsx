import React from 'react';
import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export function Card({ glass, className = '', children, ...props }: CardProps) {
  return (
    <div className={`${styles.card} ${glass ? styles.glass : ''} ${className}`} {...props}>
      {children}
    </div>
  );
}
