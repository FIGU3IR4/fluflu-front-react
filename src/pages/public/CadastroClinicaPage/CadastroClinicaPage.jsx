// Caminho: src/pages/public/CadastroClinicaPage/CadastroClinicaPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clinicaService } from '../../../services/clinicaService';
import useToast from '../../../hooks/useToast';
import Card from '../../../components/ui/Card/Card';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './CadastroClinicaPage.module.css';

export default function CadastroClinicaPage() {
  const navigate = useNavigate();
  const toast = useToast();
  
  // Adicionado o campo 'contato' no estado inicial do formulário
  const [form, setForm] = useState({ 
    nome: '', 
    cnpj: '', 
    contato: '', 
    endereco: '', 
    email: '', 
    senha: '' 
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Mantém a limpeza do CNPJ para enviar apenas números ao backend (evitando o Erro 400)
      const payload = {
        ...form,
        cnpj: form.cnpj.replace(/\D/g, '')
      };

      await clinicaService.cadastrarClinica(payload);
      toast.success('Clínica cadastrada! Aguarde validação ou faça login.');
      navigate('/login/clinica');
    } catch (error) {
      console.error("Erro no cadastro:", error);
      toast.error('Erro ao cadastrar clínica. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <h2 className={styles.title}>Credenciamento de Estabelecimento</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input 
            label="Razão Social / Nome Fantasia" 
            value={form.nome} 
            onChange={e => setForm({ ...form, nome: e.target.value })} 
            required 
          />
          
          <Input 
            label="CNPJ" 
            mask="cnpj" 
            value={form.cnpj} 
            onChange={e => setForm({ ...form, cnpj: e.target.value })} 
            placeholder="00.000.000/0000-00" 
            required 
          />

          {/* NOVO CAMPO: Contato (Telefone/Celular) */}
          <Input 
            label="Telefone de Contato" 
            mask="phone" // Se o seu componente Input aceitar máscara de telefone (ex: phone ou tel)
            value={form.contato} 
            onChange={e => setForm({ ...form, contato: e.target.value })} 
            placeholder="(00) 00000-0000"
          />

          <Input 
            label="Endereço Sede" 
            value={form.endereco} 
            onChange={e => setForm({ ...form, endereco: e.target.value })} 
            required 
          />
          
          <Input 
            label="E-mail para Contato" 
            type="email" 
            value={form.email} 
            onChange={e => setForm({ ...form, email: e.target.value })} 
            required 
          />
          
          <Input 
            label="Senha Administrativa" 
            type="password" 
            value={form.senha} 
            onChange={e => setForm({ ...form, senha: e.target.value })} 
            required 
          />
          
          <Btn type="submit" loading={loading} className={styles.btn}>Solicitar Parceria</Btn>
        </form>
      </Card>
    </div>
  );
}