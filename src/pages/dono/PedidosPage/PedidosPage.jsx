// Caminho: src/pages/dono/PedidosPage/PedidosPage.jsx
import React, { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import usePedidos from '../../../hooks/usePedidos';
import useAuth from '../../../hooks/useAuth';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import ProdutoCard from '../../../components/pedido/ProdutoCard/ProdutoCard';
import CarrinhoPanel from '../../../components/pedido/CarrinhoPanel/CarrinhoPanel';
import styles from './PedidosPage.module.css';

export default function PedidosPage() {
  const { userId } = useAuth();
  const { produtos, carrinho, totalCarrinho, loading, buscarProdutos, addCarrinho, removeCarrinho, updateQtd, finalizarPedido } = usePedidos();
  
  const [targetClinica, setTargetClinica] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearchStore = (e) => {
    e.preventDefault();
    if (!targetClinica) return;
    buscarProdutos(targetClinica);
    setSearched(true);
  };

  const handleCheckout = () => {
    finalizarPedido(userId, Number(targetClinica));
  };

  return (
    <div className={styles.page}>
      <div className={styles.storeFinder}>
        <div>
          <h2 className={styles.title}>Loja Pet Conveniada</h2>
          <p className={styles.subtitle}>Insira o ID da clínica para acessar o catálogo de produtos locais</p>
        </div>
        <form onSubmit={handleSearchStore} className={styles.formRow}>
          <div className={styles.inputFix}><Input type="number" placeholder="Código da clínica (Ex: 1)" value={targetClinica} onChange={e => setTargetClinica(e.target.value)} /></div>
          <Btn type="submit" variant="primary">Ver Vitrine</Btn>
        </form>
      </div>

      {searched && (
        <div className={styles.marketGrid}>
          <div className={styles.productsColumn}>
            <h3 className={styles.sectionTitle}>Produtos Disponíveis</h3>
            <div className={styles.grid}>
              {produtos.map(p => <ProdutoCard key={p.id} produto={p} onAdd={addCarrinho} />)}
            </div>
          </div>
          <div className={styles.cartColumn}>
            <CarrinhoPanel items={carrinho} total={totalCarrinho} onUpdateQtd={updateQtd} onRemove={removeCarrinho} onCheckout={handleCheckout} loading={loading} />
          </div>
        </div>
      )}
    </div>
  );
}