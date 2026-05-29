// Caminho: src/pages/clinica/LaudosPage/LaudosPage.jsx
import React, { useState } from 'react';
import useClinicaAdmin from '../../../hooks/useClinicaAdmin';
import Card from '../../../components/ui/Card/Card';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './LaudosPage.module.css';

export default function LaudosPage() {
  const { emitirLaudo } = useClinicaAdmin();
  const [agId, setAgId] = useState('');
  const [diag, setDiag] = useState('');
  const [presc, setPresc] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmissao = (e) => {
    e.preventDefault();
    if (!agId || !diag) return;
    setLoading(true);
    emitirLaudo(Number(agId), diag, presc);
    setAgId(''); setDiag(''); setPresc('');
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Emissão de Laudo e Prontuário</h2>
      <Card className={styles.card}>
        <form onSubmit={handleEmissao} className={styles.form}>
          <Input label="Código do Agendamento Concluído" type="number" placeholder="Ex: 50" value={agId} onChange={e => setAgId(e.target.value)} required />
          <div className={styles.field}>
            <label className={styles.label}>Diagnóstico Clínico</label>
            <textarea className={styles.textarea} placeholder="Descreva os achados e o estado de saúde do animal..." value={diag} onChange={e => setDiag(e.target.value)} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Prescrição Médica</label>
            <textarea className={styles.textarea} placeholder="Medicamentos, dosagem, exames complementares..." value={presc} onChange={e => setPresc(e.target.value)} />
          </div>
          <Btn type="submit" variant="primary" loading={loading}>Assinar e Emitir Laudo</Btn>
        </form>
      </Card>
    </div>
  );
}