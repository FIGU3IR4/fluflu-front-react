// Caminho: src/components/search/SearchBar/SearchBar.jsx
import React from 'react';
import { Search } from 'lucide-react';
import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange, placeholder = 'Busque por clínica, serviço ou cidade...' }) {
  return (
    <div className={styles.container}>
      <div className={styles.boxInput}>
        <Search className={styles.icon} size={20} />
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={styles.input} />
      </div>
      <button className={styles.btnSearch}>Buscar</button>
    </div>
  );
}