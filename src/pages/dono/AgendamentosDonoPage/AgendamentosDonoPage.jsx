// Caminho: src/pages/dono/AgendamentosDonoPage/AgendamentosDonoPage.jsx
import React, { useState } from 'react';
import useAgendamentos from '../../../hooks/useAgendamentos';
import AgendamentoForm from '../../../components/agendamento/AgendamentoForm/AgendamentoForm';
import AgendamentoCard from '../../../components/agendamento/AgendamentoCard/AgendamentoCard';
import Card from '../../../components/ui/Card/Card';
import styles from './AgendamentosDonoPage.module.css';

export default function AgendamentosDonoPage() {
  const { agendamentos, vets, servicos, pets, loadingVets, loadingServicos, fetchVetsEServicos, criarAgendamento } = useAgendamentos();
  const [localHistory, setLocalHistory] = useState([]);

  const handleSave = async (form) => {
    const success = await criarAgendamento(form);
    if (success) {
      setLocalHistory(p => [{ id: Date.now(), dataAgendamento: form.dataHora, status: 'PENDENTE', petId: form.petId }, ...p]);
    }
  };

  const combinedHistory = [...localHistory, ...agendamentos];

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Solicitar Nova Consulta</h2>
      
      <div className={styles.boxGrid}>
        <Card className={styles.formCard}>
          <AgendamentoForm
            pets={pets}
            vets={vets}
            servicos={servicos}
            onClinicaSearch={fetchVetsEServicos}
            onCreate={handleSave}
            loadingVets={loadingVets}
            loadingServicos={loadingServicos}
          />
        </Card>

        <div className={styles.historyColumn}>
          <h3 className={styles.columnTitle}>Solicitações da Sessão</h3>
          <div className={styles.historyList}>
            {combinedHistory.length === 0 ? (
              <p className={styles.empty}>Nenhum agendamento efetuado nesta janela.</p>
            ) : (
              combinedHistory.map((item, idx) => <AgendamentoCard key={item.id || idx} item={item} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}