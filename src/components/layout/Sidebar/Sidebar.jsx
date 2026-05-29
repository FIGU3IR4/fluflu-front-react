// Caminho: src/components/layout/Sidebar/Sidebar.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PawPrint, Calendar, ShoppingBag, LogOut, Users, HeartPulse, PackageOpen } from 'lucide-react';
import useAuth from '../../../hooks/useAuth';
import Avatar from '../../ui/Avatar/Avatar';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const { role, subject, logout } = useAuth();
  const navigate = useNavigate();

  const isDono = role === 'ROLE_DONO';

  const menuItems = isDono ? [
    { path: '/dono/dashboard', label: 'Painel', icon: LayoutDashboard },
    { path: '/dono/pets', label: 'Meus Pets', icon: PawPrint },
    { path: '/dono/agendamentos', label: 'Agendamentos', icon: Calendar },
    { path: '/dono/pedidos', label: 'Comprar Loja', icon: ShoppingBag },
  ] : [
    { path: '/clinica/dashboard', label: 'Indicadores', icon: LayoutDashboard },
    { path: '/clinica/agendamentos', label: 'Atendimentos', icon: Calendar },
    { path: '/clinica/veterinarios', label: 'Veterinários', icon: Users },
    { path: '/clinica/servicos', label: 'Serviços', icon: HeartPulse },
    { path: '/clinica/produtos', label: 'Produtos', icon: PackageOpen },
    { path: '/clinica/laudos', label: 'Laudos/Prontuário', icon: PawPrint },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <PawPrint size={24} className={styles.brandIcon} />
        <span className={styles.brandText}>FluFlu Pet</span>
      </div>
      <div className={styles.userSection}>
        <Avatar initials={subject || 'U'} color={isDono ? 'blue' : 'green'} />
        <div className={styles.userInfo}>
          <p className={styles.userName}>{subject || 'Usuário Logado'}</p>
          <p className={styles.userRole}>{isDono ? 'Tutor/Dono' : 'Clínica Admin'}</p>
        </div>
      </div>
      <nav className={styles.nav}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
              <Icon size={18} className={styles.icon} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <button className={styles.logoutBtn} onClick={handleLogout}>
        <LogOut size={18} className={styles.icon} />
        <span>Sair da Conta</span>
      </button>
    </aside>
  );
}