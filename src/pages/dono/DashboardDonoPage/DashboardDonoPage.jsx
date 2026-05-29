// Caminho: src/pages/dono/DashboardDonoPage/DashboardDonoPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, PawPrint, ShoppingBag, ArrowUpRight } from 'lucide-react';
import Card from '../../../components/ui/Card/Card';
import styles from './DashboardDonoPage.module.css';

export default function DashboardDonoPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h2 className={styles.title}>Seja bem-vindo, Tutor!</h2>
        <p className={styles.subtitle}>Gerencie a saúde, histórico e bem-estar dos seus companheiros.</p>
      </header>

      <div className={styles.gridResumo}>
        <Card className={styles.menuCard} onClick={() => navigate('/dono/pets')}>
          <div className={`${styles.iconWrapper} ${styles.blue}`}><PawPrint size={22} /></div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Meus Pets</span>
            <p className={styles.cardDesc}>Visualize e cadastre animais sob sua tutela</p>
          </div>
          <ArrowUpRight size={16} className={styles.arrow} />
        </Card>

        <Card className={styles.menuCard} onClick={() => navigate('/dono/agendamentos')}>
          <div className={`${styles.iconWrapper} ${styles.green}`}><Calendar size={22} /></div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Solicitar Consulta</span>
            <p className={styles.cardDesc}>Agende procedimentos e exames nas redes</p>
          </div>
          <ArrowUpRight size={16} className={styles.arrow} />
        </Card>

        <Card className={styles.menuCard} onClick={() => navigate('/dono/pedidos')}>
          <div className={`${styles.iconWrapper} ${styles.orange}`}><ShoppingBag size={22} /></div>
          <div className={styles.cardInfo}>
            <span className={styles.cardTitle}>Loja Conveniada</span>
            <p className={styles.cardDesc}>Rações, medicamentos e assessórios pet</p>
          </div>
          <ArrowUpRight size={16} className={styles.arrow} />
        </Card>
      </div>

      <Card className={styles.bannerInfo}>
        <h4>Lembrete Importante de Saúde</h4>
        <p>A campanha estadual de vacinação antirrábica em Recife e Região Metropolitana segue ativa. Certifique-se de manter a carteira vacinal do seu animal atualizada para evitar infecções.</p>
      </Card>
    </div>
  );
}