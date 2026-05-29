// Caminho: src/components/pet/PetForm/PetForm.jsx
import React, { useState } from 'react';
import Input from '../../ui/Input/Input';
import Btn from '../../ui/Btn/Btn';
import styles from './PetForm.module.css';

export default function PetForm({ onSubmit, loading }) {
  const [form, setForm] = useState({ nome: '', especie: 'CACHORRO', raca: '', idade: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.idade) return;
    onSubmit({ ...form, idade: Number(form.idade) });
  };

  return (
    <form onSubmit={handleFormSubmit} className={styles.form}>
      <Input label="Nome do Pet" name="nome" value={form.nome} onChange={handleChange} placeholder="Ex: Mel, Thor" required />
      <div className={styles.fieldGroup}>
        <label className={styles.selectLabel}>Espécie</label>
        <select name="especie" value={form.especie} onChange={handleChange} className={styles.select}>
          <option value="CACHORRO">Cachorro</option>
          <option value="GATO">Gato</option>
          <option value="OUTRO">Outro</option>
        </select>
      </div>
      <Input label="Raça" name="raca" value={form.raca} onChange={handleChange} placeholder="Ex: Poodle, Vira-lata" />
      <Input label="Idade (Anos)" name="idade" type="number" value={form.idade} onChange={handleChange} placeholder="Ex: 2" required min="0" />
      <Btn type="submit" loading={loading} className={styles.submitBtn}>Salvar Cadastro</Btn>
    </form>
  );
}