import React from 'react';
import ClinicaCard from '../ClinicaCard/ClinicaCard';
import styles from './ClinicaGrid.module.css';

export default function ClinicaGrid({ clinicas, loading, onSelect }) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {[1, 2, 3].map((n) => (
          <div key={n} className={styles.skeletonCard}>
            <div className={styles.shimmerTop} />
            <div className={styles.shimmerBody}>
              <div className={styles.shimmerLineTitle} />
              <div className={styles.shimmerLineText} />
              <div className={styles.shimmerLineBtn} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {clinicas.map((c) => <ClinicaCard key={c.id} clinica={c} onSelect={onSelect} />)}
    </div>
  );
}