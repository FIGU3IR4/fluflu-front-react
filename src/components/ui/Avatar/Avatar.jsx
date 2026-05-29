import React from 'react';
import styles from './Avatar.module.css';

export default function Avatar({ initials, size = 'md', color = 'green' }) {
  return (
    <div className={`${styles.avatar} ${styles[size]} ${styles[color]}`}>
      {initials ? initials.slice(0, 2).toUpperCase() : 'P'}
    </div>
  );
}