// Caminho: src/pages/dono/PetsPage/PetsPage.jsx
import React, { useState } from 'react';
import { Plus, HelpCircle } from 'lucide-react';
import usePets from '../../../hooks/usePets';
import PetCard from '../../../components/pet/PetCard/PetCard';
import PetForm from '../../../components/pet/PetForm/PetForm';
import Modal from '../../../components/ui/Modal/Modal';
import Btn from '../../../components/ui/Btn/Btn';
import EmptyState from '../../../components/ui/EmptyState/EmptyState';
import styles from './PetsPage.module.css';

export default function PetsPage() {
  const { pets, loading, cadastrarPet } = usePets();
  const [modalOpen, setModalOpen] = useState(false);

  const handleCreatePet = async (formData) => {
    const success = await cadastrarPet(formData);
    if (success) setModalOpen(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Meus Companheiros</h2>
          <p className={styles.subtitle}>Gerencie a listagem e perfis biológicos</p>
        </div>
        <Btn variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus size={16} style={{ marginRight: '6px' }} /> Cadastrar Pet
        </Btn>
      </div>

      {loading && pets.length === 0 ? (
        <p>Carregando pets registrados...</p>
      ) : pets.length === 0 ? (
        <EmptyState icon={HelpCircle} title="Nenhum pet associado" description="Você ainda não cadastrou nenhum pet no sistema FluFlu. Clique no botão acima para iniciar." />
      ) : (
        <div className={styles.grid}>
          {pets.map(p => <PetCard key={p.id} pet={p} />)}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Cadastrar Novo Pet" size="sm">
        <PetForm onSubmit={handleCreatePet} loading={loading} />
      </Modal>
    </div>
  );
}