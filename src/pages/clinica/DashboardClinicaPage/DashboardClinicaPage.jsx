// Caminho: src/pages/clinica/DashboardClinicaPage/DashboardClinicaPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, HeartPulse, PackageOpen, CalendarClock, ChevronRight } from 'lucide-react';
import Card from '../../../components/ui/Card/Card';
import styles from './DashboardClinicaPage.module.css';

export default function DashboardClinicaPage() {
  const navigate = useNavigate();

  // Dados mockados estruturados para o gráfico SVG nativo proporcional
  const graphData = [
    { nome: 'Cons. Geral', preco: 150 },
    { nome: 'Vacinação', preco: 90 },
    { nome: 'Castração', preco: 450 },
    { nome: 'Exame Sangue', preco: 180 }
  ];

  const maxPrice = Math.max(...graphData.map(g => g.preco));
  const svgHeight = 160;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h2 className={styles.title}>Indicadores Gerenciais</h2>
        <p className={styles.subtitle}>Acompanhe o desempenho técnico e financeiro da unidade</p>
      </header>

      {/* 4 CARDS KPI NO TOPO */}
      <div className={styles.kpiGrid}>
        <Card className={styles.kpi}>
          <div className={styles.kpiHead}><span>Veterinários</span><Users size={16} className={styles.kpiIcon} /></div>
          <strong className={styles.kpiValue}>8</strong>
        </Card>
        <Card className={styles.kpi}>
          <div className={styles.kpiHead}><span>Serviços Oferecidos</span><HeartPulse size={16} className={styles.kpiIcon} /></div>
          <strong className={styles.kpiValue}>12</strong>
        </Card>
        <Card className={styles.kpi}>
          <div className={styles.kpiHead}><span>Produtos Loja</span><PackageOpen size={16} className={styles.kpiIcon} /></div>
          <strong className={styles.kpiValue}>46</strong>
        </Card>
        <Card className={styles.kpi}>
          <div className={styles.kpiHead}><span>Fila Pendente</span><CalendarClock size={16} className={styles.kpiIcon} /></div>
          <strong className={`${styles.kpiValue} ${styles.accent}`}>3</strong>
        </Card>
      </div>

      <div className={styles.dashboardBody}>
        {/* GRÁFICO DE BARRAS SVG PURO */}
        <Card className={styles.chartCard}>
          <h3 className={styles.cardTitle}>Tabela Comparativa de Preço por Serviço (R$)</h3>
          <div className={styles.svgWrapper}>
            <svg viewBox={`0 0 400 ${svgHeight}`} className={styles.svgChart}>
              {graphData.map((d, i) => {
                const barWidth = 45;
                const gap = 45;
                const x = 30 + i * (barWidth + gap);
                const barHeight = (d.preco / maxPrice) * (svgHeight - 40);
                const y = svgHeight - 25 - barHeight;

                return (
                  <g key={i}>
                    {/* Barra */}
                    <rect x={x} y={y} width={barWidth} height={barHeight} fill="var(--green-600)" rx="4" />
                    {/* Preço Label */}
                    <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" className={styles.chartValue}>R${d.preco}</text>
                    {/* Nome do Serviço */}
                    <text x={x + barWidth / 2} y={svgHeight - 8} textAnchor="middle" className={styles.chartLabel}>{d.nome}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Card>

        {/* NAVEGAÇÃO ACESSO RÁPIDO */}
        <div className={styles.quickNav}>
          <h3 className={styles.cardTitle}>Acesso Rápido</h3>
          <div className={styles.navList}>
            <div className={styles.navItem} onClick={() => navigate('/clinica/agendamentos')}>
              <span>Painel de Atendimento</span><ChevronRight size={16} />
            </div>
            <div className={styles.navItem} onClick={() => navigate('/clinica/laudos')}>
              <span>Emitir Novo Prontuário/Laudo</span><ChevronRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}