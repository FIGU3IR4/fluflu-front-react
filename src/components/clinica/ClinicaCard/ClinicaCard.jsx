import React from 'react';
import { MapPin, Star } from 'lucide-react';
import Card from '../../ui/Card/Card';
import Badge from '../../ui/Badge/Badge';
import Btn from '../../ui/Btn/Btn';
import styles from './ClinicaCard.module.css';

export default function ClinicaCard({ clinica, onSelect }) {
  return (
    <Card className={styles.card}>
      <div className={styles.topBar}>
        <div className={styles.avatar}>{clinica.nome[0]}</div>
      </div>
      <div className={styles.body}>
        <h4 className={styles.title}>{clinica.nome}</h4>
        <div className={styles.infoRow}>
          <MapPin size={14} className={styles.icon} />
          <span className={styles.text}>{clinica.endereco}</span>
        </div>
        <div className={styles.badgeRow}>
          <Badge color="green">{clinica.especialidade || 'Geral'}</Badge>
          <div className={styles.stars}>
            <Star size={14} fill="var(--yellow)" stroke="var(--yellow)" />
            <Star size={14} fill="var(--yellow)" stroke="var(--yellow)" />
            <Star size={14} fill="var(--yellow)" stroke="var(--yellow)" />
            <Star size={14} fill="var(--yellow)" stroke="var(--yellow)" />
            <Star size={14} fill="var(--yellow)" stroke="var(--yellow)" />
          </div>
        </div>
        <Btn variant="outline" size="sm" className={styles.btn} onClick={() => onSelect(clinica)}>Ver detalhes</Btn>
      </div>
    </Card>
  );
}