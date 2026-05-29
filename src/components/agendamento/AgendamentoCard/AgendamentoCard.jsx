import React from 'react';
import { Calendar, Clock, User2 } from 'lucide-react';
import Card from '../../ui/Card/Card';
import Badge from '../../ui/Badge/Badge';
import styles from './AgendamentoCard.module.css';

export default function AgendamentoCard({ item }) {
  const dateObj = new Date(item.dataAgendamento);

  const getStatusColor = (st) => {
    if (st === 'PENDENTE') return 'yellow';
    if (st === 'CONFIRMADO') return 'blue';
    if (st === 'CONCLUIDO') return 'green';
    return 'red';
  };

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.serviceName}>{item.servicoNome || 'Procedimento Clínico'}</span>
          <p className={styles.petName}>Paciente: <strong>{item.petNome || `ID: ${item.petId}`}</strong></p>
        </div>
        <Badge color={getStatusColor(item.status)}>{item.status}</Badge>
      </div>
      <div className={styles.footer}>
        <div className={styles.meta}>
          <Calendar size={14} />
          <span>{dateObj.toLocaleDateString('pt-BR')}</span>
        </div>
        <div className={styles.meta}>
          <Clock size={14} />
          <span>{dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        {item.veterinarioId && (
          <div className={styles.meta}>
            <User2 size={14} />
            <span>Médico ID: {item.veterinarioId}</span>
          </div>
        )}
      </div>
    </Card>
  );
}