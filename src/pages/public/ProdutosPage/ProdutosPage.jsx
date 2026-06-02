import React, { useState } from 'react';
import ProdutoCard from '../../../components/ProdutoCard/ProdutoCard';
import Input from '../../../components/ui/Input/Input';
import styles from './ProdutosPage.module.css';

// Dados falsos para testar a interface
const MOCK_PRODUTOS = [
   { id: 1, nome: "Ração Royal Canin 15kg", clinica: "Pet Shop Cão Feliz", preco: 210.50 },
   { id: 2, nome: "Vacina V10 (Aplicação)", clinica: "Clínica Vet Saúde", preco: 120.00 },
   { id: 3, nome: "Brinquedo Osso de Borracha", clinica: "Pet Shop Cão Feliz", preco: 25.90 },
   { id: 4, nome: "Shampoo Antipulgas", clinica: "FluFlu Pet Care", preco: 45.00 },
];

export default function ProdutosPage() {
  const [busca, setBusca] = useState('');
  const [produtos, setProdutos] = useState(MOCK_PRODUTOS);

  // Função que será chamada quando o botão "Adicionar" do card for clicado
  const handleAddCart = (produto) => {
    console.log("Item adicionado ao carrinho:", produto);
    // Aqui vai entrar a lógica para salvar no carrinho real depois
  };

  // Filtra os produtos com base no que o usuário digitar (nome ou clínica)
  const produtosFiltrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.clinica.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Produtos</h1>
        <div className={styles.searchBar}>
          <Input
            placeholder="Buscar por produto ou clínica..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </header>

      <main className={styles.grid}>
        {produtosFiltrados.map(produto => (
          <ProdutoCard
            key={produto.id}
            produto={produto}
            onAddCart={handleAddCart}
          />
        ))}
        
        {produtosFiltrados.length === 0 && (
          <p className={styles.empty}>Nenhum produto encontrado.</p>
        )}
      </main>
    </div>
  );
}