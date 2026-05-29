// Caminho: src/components/ui/Table/Table.jsx
import React from 'react';
import styles from './Table.module.css';

export default function Table({ cols, rows, emptyMessage = 'Nenhum registro encontrado.' }) {
  return (
    <div className={styles.responsiveWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {cols.map((c, idx) => (
              <th key={c.key || idx} style={{ textAlign: c.align || 'left' }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows && rows.length > 0 ? (
            rows.map((row, rIdx) => (
              <tr key={row.id || rIdx}>
                {cols.map((c, cIdx) => (
                  <td key={c.key || cIdx} style={{ textAlign: c.align || 'left' }}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={cols.length} className={styles.emptyCell}>{emptyMessage}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}