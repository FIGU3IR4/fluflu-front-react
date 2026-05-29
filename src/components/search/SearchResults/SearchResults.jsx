import React from 'react';
import { SearchCode } from 'lucide-react';
import EmptyState from '../../ui/EmptyState/EmptyState';
import styles from './SearchResults.module.css';

export default function SearchResults({ count, term }) {
  if (count > 0) return <p className={styles.feedback}>Exibindo {count} {count === 1 ? 'resultado encontrado' : 'resultados encontrados'} para "{term}".</p>;
  return (
    <div className={styles.emptyBox}>
      <EmptyState icon={SearchCode} title="Nenhum correspondente" description={`Não encontramos clínicas associadas ao termo "${term}". Tente outra busca.`} />
    </div>
  );
}