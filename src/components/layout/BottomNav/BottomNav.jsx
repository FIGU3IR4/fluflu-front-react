// Caminho: src/components/layout/BottomNav/BottomNav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PawPrint, Calendar, ShoppingBag } from 'lucide-react';
import useAuth from '../../../hooks/useAuth';
import styles from './BottomNav.module.css';

export default function BottomNav() {
  const { role } = useAuth();
  if (role !== 'ROLE_DONO') return null;

  return (
    <nav className={styles.bottomNav}>
      <NavLink to="/dono/dashboard" className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}>
        <LayoutDashboard size={20} />
        <span>Painel</span>
      </NavLink>
      <NavLink to="/dono/pets" className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}>
        <PawPrint size={20} />
        <span>Pets</span>
      </NavLink>
      <NavLink to="/dono/agendamentos" className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}>
        <Calendar size={20} />
        <span>Agenda</span>
      </NavLink>
      <NavLink to="/dono/pedidos" className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}>
        <ShoppingBag size={20} />
        <span>Loja</span>
      </NavLink>
    </nav>
  );
}