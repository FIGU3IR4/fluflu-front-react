// Caminho: src/components/ui/Btn/Btn.jsx
import React from 'react';
import styles from './Btn.module.css';
import Spinner from '../Spinner/Spinner';

export default function Btn({ children, variant = 'primary', size = 'md', loading = false, className = '', disabled, ...props }) {
  return (
    <button className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`} disabled={disabled || loading} {...props}>
      {loading && <Spinner size="sm" className={styles.spinner} />}
      <span className={loading ? styles.hiddenText : ''}>{children}</span>
    </button>
  );
}