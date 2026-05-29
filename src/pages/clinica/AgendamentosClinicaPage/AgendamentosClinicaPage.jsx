// Caminho: src/pages/clinica/AgendamentosClinicaPage/AgendamentosClinicaPage.jsx
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import useClinicaAdmin from '../../../hooks/useClinicaAdmin';
import Table from '../../../components/ui/Table/Table';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import Badge from '../../../components/ui/Badge/Badge';
import styles from './AgendamentosClinicaPage.module.css';

export default function AgendamentosClinicaPage() {
  const { agendamentosFiltrados, loading, buscarAgendamentosPorPet, atualizarStatus } = useClinicaAdmin();
  const [searchPetId, setSearchPetId] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchPetId) return;
    buscarAgendamentosPorPet(searchPetId);
  };

  const cols = [
    { key: 'id', label: 'Consulta' },
    { key: 'petNome', label: 'Animal/Paciente', render: r => <strong>{r.petNome || 'Pipoca'}</strong> },
    { key: 'servicoNome', label: 'Procedimento', render: r => <span>{r.servicoNome || 'Vacinação'}</span> },
    { key: 'dataAgendamento', label: 'Data/Hora', render: r => <span>{new Date(r.dataAgendamento).toLocaleString('pt-BR')}</span> },
    { key: 'status', label: 'Status', render: r => <Badge color={r.status === 'PENDENTE' ? 'yellow' : r.status === 'CONFIRMADO' ? 'blue' : 'green'}>{r.status}</Badge> },
    {
      key: 'acoes',
      label: 'Ações de Triagem',
      render: r => (
        <div className={styles.actions}>
          {r.status === 'PENDENTE' && <Btn variant="ghost" size="sm" onClick={() => atualizarStatus(r.id, 'CONFIRMADO')}>Confirmar</Btn>}
          {r.status === 'CONFIRMADO' && <Btn variant="primary" size="sm" onClick={() => atualizarStatus(r.id, 'CONCLUIDO')}>Concluir</Btn>}
        </div>
      )
    }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.searchBox}>
        <div>
          <h2 className={styles.title}>Fila de Atendimento</h2>
          <p className={styles.subtitle}>Filtre os agendamentos inserindo o código do Pet</p>
        </div>
        <form onSubmit={handleSearch} className={styles.form}>
          <div className={styles.inputWrapper}><Input type="number" placeholder="ID do Pet (Ex: 11)" value={searchPetId} onChange={e => setSearchPetId(e.target.value)} /></div>
          <Btn type="submit" variant="primary"><Search size={16} /> Filtrar</Btn>
        </form>
      </div>

      <Table cols={cols} rows={agendamentosFiltrados} emptyMessage="Busque por um ID de Pet válido para listar a triagem." />
    </div>
  );
}