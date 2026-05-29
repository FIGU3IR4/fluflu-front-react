import React from 'react';
import { ShoppingBag } from 'lucide-react';
import Card from '../../ui/Card/Card';
import Btn from '../../ui/Btn/Btn';
import styles from './ProdutoCard.module.css';

export default function ProdutoCard({ produto, onAdd }) {
  return (
    <Card className={styles.card}>
      <div className={styles.boxImage}>
        <ShoppingBag size={28} className={styles.icon} />
      </div>
      <div className={styles.info}>
        <h4 className={styles.title}>{produto.nome}</h4>
        <p className={styles.desc}>{produto.descricao || 'Item de primeira necessidade para seu companheiro.'}</p>
        <div className={styles.footerRow}>
          <span className={styles.price}>R$ {produto.preco?.toFixed(2)}</span>
          <Btn variant="primary" size="sm" onClick={() => onAdd(produto)}>+ Carrinho</Btn>
        </div>
      </div>
    </Card>
  );
}