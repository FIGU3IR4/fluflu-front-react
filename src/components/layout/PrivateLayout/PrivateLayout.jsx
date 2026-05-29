// Caminho: src/components/layout/PrivateLayout/PrivateLayout.jsx
import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import BottomNav from '../BottomNav/BottomNav';
import styles from './PrivateLayout.module.css';

export default function PrivateLayout({ children }) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.mainContent}>
        <div className={styles.container}>{children}</div>
      </main>
      <BottomNav />
    </div>
  );
}