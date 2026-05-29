// Caminho: src/pages/clinica/ProdutosPage/ProdutosPage.jsx
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import useClinicaAdmin from '../../../hooks/useClinicaAdmin';
import Table from '../../../components/ui/Table/Table';
import Modal from '../../../components/ui/Modal/Modal';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './ProdutosPage.module.css';

export default function ProdutosPage() {
  const { produtos, adicionarProduto } = useClinicaAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ nome: '', preco: '', descricao: '' });

  const cols = [
    { key: 'id', label: 'SKU / ID' },
    { key: 'nome', label: 'Nome do Produto' },
    { key: 'descricao', label: 'Descrição Curta' },
    { key: 'preco', label: 'Preço', render: r => <span>R$ {Number(r.preco).toFixed(2)}</span> }
  ];

  const handleSave = (e) => {
    e.preventDefault();
    adicionarProduto(form);
    setForm({ nome: '', preco: '', descricao: '' });
    setModalOpen(false);
  };

  const currentRows = produtos.length ? produtos : [
    { id: 1, nome: 'Ração Premium Cães 3kg', preco: 120, descricao: 'Fórmula natural' },
    { id: 2, nome: 'Shampoo Neutro Pet 500ml', preco: 35, descricao: 'Hipoalergênico' }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Estoque da Loja Pet</h2>
          <p className={styles.subtitle}>Gerencie itens visíveis para os tutores logados</p>
        </div>
        <Btn variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus size={16} style={{ marginRight: '6px' }} /> Novo Produto
        </Btn>
      </div>

      <Table cols={cols} rows={currentRows} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Cadastrar Produto" size="sm">
        <form onSubmit={handleSave} className={styles.form}>
          <Input label="Nome comercial" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} required />
          <Input label="Descrição Curta" value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} />
          <Input label="Preço (R$)" type="number" value={form.preco} onChange={e => setForm({ ...form, preco: e.target.value })} required />
          <Btn type="submit" variant="primary">Disponibilizar Item</Btn>
        </form>
      </Modal>
    </div>
  );
}