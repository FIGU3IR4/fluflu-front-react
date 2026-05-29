// Caminho: src/pages/clinica/ServicosPage/ServicosPage.jsx
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import useClinicaAdmin from '../../../hooks/useClinicaAdmin';
import Table from '../../../components/ui/Table/Table';
import Modal from '../../../components/ui/Modal/Modal';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './ServicosPage.module.css';

export default function ServicosPage() {
  const { servicos, adicionarServico } = useClinicaAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ nome: '', preco: '' });

  const cols = [
    { key: 'id', label: 'ID' },
    { key: 'nome', label: 'Procedimento / Exame' },
    { key: 'preco', label: 'Preço Balcão (R$)', render: r => <strong>R$ {Number(r.preco).toFixed(2)}</strong> }
  ];

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.nome || !form.preco) return;
    adicionarServico({ nome: form.nome, preco: Number(form.preco) });
    setForm({ nome: '', preco: '' });
    setModalOpen(false);
  };

  const currentRows = servicos.length ? servicos : [
    { id: 1, nome: 'Consulta Clínica Geral', preco: 150 },
    { id: 2, nome: 'Vacinação Antirrábica', preco: 90 }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Catálogo de Serviços</h2>
          <p className={styles.subtitle}>Tabela de precificação de exames e consultas</p>
        </div>
        <Btn variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus size={16} style={{ marginRight: '6px' }} /> Adicionar Serviço
        </Btn>
      </div>

      <Table cols={cols} rows={currentRows} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Novo Serviço" size="sm">
        <form onSubmit={handleSave} className={styles.form}>
          <Input label="Título do Serviço" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} required />
          <Input label="Preço Praticado (R$)" type="number" value={form.preco} onChange={e => setForm({ ...form, preco: e.target.value })} required />
          <Btn type="submit" variant="primary">Adicionar no Catálogo</Btn>
        </form>
      </Modal>
    </div>
  );
}