// Caminho: src/components/layout/Header/Header.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PawPrint } from 'lucide-react';
import Btn from '../../ui/Btn/Btn';
import styles from './Header.module.css';

export default function Header() {
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <PawPrint size={26} className={styles.logoIcon} />
          <span>FluFlu <span className={styles.logoAccent}>Pet</span></span>
        </Link>
        <nav className={styles.nav}>
          <Btn variant="ghost" size="sm" onClick={() => navigate('/login/clinica')}>Sou Clínica</Btn>
          <Btn variant="primary" size="sm" onClick={() => navigate('/login/dono')}>Entrar como Dono</Btn>
        </nav>
      </div>
    </header>
  );
}