import React from 'react';
import styles from './EmptyState.module.css';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className={styles.box}>
      {Icon && <div className={styles.iconWrapper}><Icon size={40} /></div>}
      <h4 className={styles.title}>{title}</h4>
      <p className={styles.desc}>{description}</p>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}