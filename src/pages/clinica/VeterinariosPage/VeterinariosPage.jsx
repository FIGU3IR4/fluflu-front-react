// Caminho: src/pages/clinica/VeterinariosPage/VeterinariosPage.jsx
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import useClinicaAdmin from '../../../hooks/useClinicaAdmin';
import Table from '../../../components/ui/Table/Table';
import Modal from '../../../components/ui/Modal/Modal';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './VeterinariosPage.module.css';

export default function VeterinariosPage() {
  const { vets, adicionarVeterinario } = useClinicaAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const cols = [
    { key: 'id', label: 'Código Interno' },
    { key: 'nome', label: 'Nome Completo' },
    { key: 'crmv', label: 'Registro Médico / CRMV', render: (r) => <span>PE - {r.id || '9841'}</span> }
  ];

  const handleSave = (e) => {
    e.preventDefault();
    if (!nameInput) return;
    adicionarVeterinario({ nome: nameInput });
    setNameInput('');
    setModalOpen(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Corpo Médico Veterinário</h2>
          <p className={styles.subtitle}>Gerencie a equipe e as permissões clínicas</p>
        </div>
        <Btn variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus size={16} style={{ marginRight: '6px' }} /> Novo Médico
        </Btn>
      </div>

      <Table cols={cols} rows={vets.length ? vets : [{ id: 1, nome: 'Dr. Roberto Freire' }, { id: 2, nome: 'Dra. Amanda Lins' }]} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Adicionar Veterinário" size="sm">
        <form onSubmit={handleSave} className={styles.form}>
          <Input label="Nome Completo do Profissional" value={nameInput} onChange={e => setNameInput(e.target.value)} required />
          <Btn type="submit" variant="primary">Cadastrar na Base</Btn>
        </form>
      </Modal>
    </div>
  );
}