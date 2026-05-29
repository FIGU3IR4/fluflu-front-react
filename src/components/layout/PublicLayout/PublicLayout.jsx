// Caminho: src/components/layout/PublicLayout/PublicLayout.jsx
import React from 'react';
import Header from '../Header/Header';
import styles from './PublicLayout.module.css';

export default function PublicLayout({ children }) {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.main}>{children}</div>
      <footer className={styles.footer}>
        <p>© 2026 FluFlu Pet S.A. Recife, Pernambuco. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}