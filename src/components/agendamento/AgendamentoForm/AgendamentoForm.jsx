// Caminho: src/components/agendamento/AgendamentoForm/AgendamentoForm.jsx
import React, { useState } from 'react';
import Input from '../../ui/Input/Input';
import Btn from '../../ui/Btn/Btn';
import styles from './AgendamentoForm.module.css';

export default function AgendamentoForm({ pets, vets, servicos, onClinicaSearch, onCreate, loadingVets, loadingServicos }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ clinicaId: '', veterinarioId: '', servicoId: '', petId: '', dataHora: '' });

  const handleNext = () => {
    if (step === 1 && form.clinicaId) { onClinicaSearch(form.clinicaId); setStep(2); }
    else if (step === 2 && form.veterinarioId && form.servicoId) setStep(3);
    else if (step === 3 && form.petId && form.dataHora) setStep(4);
  };

  const handleBack = () => setStep((p) => Math.max(1, p - 1));

  const handleFinish = () => onCreate(form);

  return (
    <div className={styles.container}>
      <div className={styles.stepsIndicator}>
        {[1, 2, 3, 4].map(s => (
          <div key={s} className={`${styles.stepIndicator} ${step >= s ? styles.stepActive : ''}`}>Passo {s}</div>
        ))}
      </div>
      <div className={styles.formBox}>
        {step === 1 && (
          <div>
            <h4 className={styles.stepTitle}>Qual o código identificador da Clínica?</h4>
            <Input label="Código da Clínica (ID)" type="number" placeholder="Ex: 1" value={form.clinicaId} onChange={e => setForm({ ...form, clinicaId: e.target.value })} />
          </div>
        )}
        {step === 2 && (
          <div>
            <h4 className={styles.stepTitle}>Selecione o Profissional e o Procedimento</h4>
            {loadingVets ? <p>Buscando equipe...</p> : (
              <div className={styles.selectsRow}>
                <div className={styles.field}>
                  <label className={styles.label}>Veterinário</label>
                  <select className={styles.select} value={form.veterinarioId} onChange={e => setForm({ ...form, veterinarioId: e.target.value })}>
                    <option value="">Selecione...</option>
                    {vets.map(v => <option key={v.id} value={v.id}>{v.nome}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Serviço</label>
                  <select className={styles.select} value={form.servicoId} onChange={e => setForm({ ...form, servicoId: e.target.value })}>
                    <option value="">Selecione...</option>
                    {servicos.map(s => <option key={s.id} value={s.id}>{s.nome} - R$ {s.preco}</option>)}
                  </select>
                </div>
              </div>
            )}
          </div>
        )}
        {step === 3 && (
          <div className={styles.stepForm}>
            <h4 className={styles.stepTitle}>Escolha o Pet e o melhor Horário</h4>
            <div className={styles.field}>
              <label className={styles.label}>Para qual pet?</label>
              <select className={styles.select} value={form.petId} onChange={e => setForm({ ...form, petId: e.target.value })}>
                <option value="">Selecione...</option>
                {pets.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
              </select>
            </div>
            <Input label="Data e Horário" type="datetime-local" value={form.dataHora} onChange={e => setForm({ ...form, dataHora: e.target.value })} />
          </div>
        )}
        {step === 4 && (
          <div>
            <h4 className={styles.stepTitle}>Tudo pronto! Verifique abaixo</h4>
            <div className={styles.resumo}>
              <p><strong>Clínica ID:</strong> {form.clinicaId}</p>
              <p><strong>Veterinário ID:</strong> {form.veterinarioId}</p>
              <p><strong>Serviço ID:</strong> {form.servicoId}</p>
              <p><strong>Pet ID:</strong> {form.petId}</p>
              <p><strong>Agendado para:</strong> {new Date(form.dataHora).toLocaleString('pt-BR')}</p>
            </div>
          </div>
        )}
        <div className={styles.actions}>
          {step > 1 && <Btn variant="outline" onClick={handleBack}>Voltar</Btn>}
          {step < 4 ? <Btn variant="primary" onClick={handleNext} className={styles.right}>Avançar</Btn> : <Btn variant="primary" onClick={handleFinish} className={styles.right}>Confirmar Agendamento</Btn>}
        </div>
      </div>
    </div>
  );
}