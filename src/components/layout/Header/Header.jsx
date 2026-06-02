// Caminho: src/components/layout/Header/Header.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
// 1. Adicionado o ícone ShoppingCart na importação
import { PawPrint, ShoppingCart } from 'lucide-react'; 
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
          {/* 2. Adicionado o botão do carrinho antes dos botões de login */}
          {/* Altere '/produtos' para a rota correta da sua página de produtos/carrinho caso seja diferente */}
          <Btn 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/produtos')}
            title="Ver Produtos"
            style={{ padding: '0.5rem' }} // Ajuste opcional para o ícone não ficar tão esticado
          >
            <ShoppingCart size={20} />
          </Btn>

          <Btn variant="ghost" size="sm" onClick={() => navigate('/login/clinica')}>Sou Clínica</Btn>
          <Btn variant="primary" size="sm" onClick={() => navigate('/login/dono')}>Entrar como Dono</Btn>
        </nav>
      </div>
    </header>
  );
}