// Caminho: src/components/pedido/CarrinhoPanel/CarrinhoPanel.jsx
import React from 'react';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import Btn from '../../ui/Btn/Btn';
import styles from './CarrinhoPanel.module.css';

export default function CarrinhoPanel({ items, total, onUpdateQtd, onRemove, onCheckout, loading }) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <ShoppingCart size={20} className={styles.icon} />
        <h4 className={styles.title}>Cesta de Compras</h4>
      </div>
      <div className={styles.body}>
        {items.length === 0 ? <p className={styles.empty}>Seu carrinho está vazio.</p> : (
          items.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <strong className={styles.itemName}>{item.nome}</strong>
                <span className={styles.itemPrice}>R$ {item.preco?.toFixed(2)}</span>
              </div>
              <div className={styles.itemActions}>
                <div className={styles.qtyBox}>
                  <button className={styles.qtyBtn} onClick={() => onUpdateQtd(item.id, item.quantidade - 1)}><Minus size={12} /></button>
                  <span className={styles.qtyValue}>{item.quantidade}</span>
                  <button className={styles.qtyBtn} onClick={() => onUpdateQtd(item.id, item.quantidade + 1)}><Plus size={12} /></button>
                </div>
                <button className={styles.deleteBtn} onClick={() => onRemove(item.id)} aria-label="Remover item"><Trash2 size={14} /></button>
              </div>
            </div>
          ))
        )}
      </div>
      {items.length > 0 && (
        <div className={styles.footer}>
          <div className={styles.totalRow}><span>Subtotal:</span><strong className={styles.totalValue}>R$ {total.toFixed(2)}</strong></div>
          <Btn variant="primary" size="md" className={styles.checkoutBtn} onClick={onCheckout} loading={loading}>Finalizar e Pagar</Btn>
        </div>
      )}
    </div>
  );
}