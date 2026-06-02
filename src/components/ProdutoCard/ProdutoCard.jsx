import React from 'react';
import { ShoppingCart } from 'lucide-react';
import Card from '../ui/Card/Card';
import Btn from '../ui/Btn/Btn';
import styles from './ProdutoCard.module.css';

export default function ProdutoCard({ produto, onAddCart }) {
  return (
    <Card className={styles.card}>
      {/* Espaço reservado para a imagem do produto */}
      <div className={styles.imagePlaceholder}>
         <span>Sem Imagem</span>
      </div>
      
      <div className={styles.info}>
        <h3 className={styles.nome}>{produto.nome}</h3>
        <p className={styles.clinica}>{produto.clinica}</p>
        <p className={styles.preco}>
          {/* Formata o número para o padrão de moeda do Brasil */}
          R$ {produto.preco.toFixed(2).replace('.', ',')}
        </p>
        
        <Btn 
          variant="primary" 
          size="sm" 
          className={styles.btn} 
          onClick={() => onAddCart(produto)}
        >
          <ShoppingCart size={16} /> Adicionar
        </Btn>
      </div>
    </Card>
  );
}