// Caminho: src/pages/public/CadastroDonoPage/CadastroDonoPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { donoService } from '../../../services/donoService';
import useToast from '../../../hooks/useToast';
import Card from '../../../components/ui/Card/Card';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './CadastroDonoPage.module.css';

export default function CadastroDonoPage() {
  const navigate = useNavigate();
  const toast = useToast();
  
  // 1. Adicionado o campo 'dataNas' ao estado inicial
  const [form, setForm] = useState({ nome: '', cpf: '', dataNas: '', login: '', senha: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDAÇÃO CRÍTICA: O DTO no Java exige @Size(min = 6) para a senha
    if (form.senha.length < 6) {
      toast.error('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    setLoading(true);
    
    // 2. Criamos um payload tirando os pontos e traço do CPF para ficar com exatos 11 dígitos
    const payload = {
      ...form,
      cpf: form.cpf.replace(/\D/g, '') // Expressão regular que remove tudo que não for número
    };

    try {
      // 3. Enviamos o 'payload' (corrigido) em vez do 'form' bruto
      await donoService.cadastrarDono(payload);
      toast.success('Cadastro de Tutor efetuado! Faça login.');
      navigate('/login/dono');
    } catch (error) {
      // 4. Corrigido para tratar falhas reais da API mostrando um erro e impedindo o redirecionamento
      console.error("Erro no cadastro:", error);
      toast.error('Erro ao realizar o cadastro. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <h2 className={styles.title}>Novo Registro de Tutor</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input 
            label="Nome Completo" 
            value={form.nome} 
            onChange={e => setForm({ ...form, nome: e.target.value })} 
            required 
          />
          <Input 
            label="CPF" 
            mask="cpf" 
            value={form.cpf} 
            onChange={e => setForm({ ...form, cpf: e.target.value })} 
            placeholder="000.000.000-00" 
            required 
          />
          {/* 5. Input de Data de Nascimento adicionado */}
          <Input 
            label="Data de Nascimento" 
            type="date"
            value={form.dataNas} 
            onChange={e => setForm({ ...form, dataNas: e.target.value })} 
            required 
          />
          <Input 
            label="Usuário / Login" 
            value={form.login} 
            onChange={e => setForm({ ...form, login: e.target.value })} 
            required 
          />
          <Input 
            label="Senha de Acesso" 
            type="password" 
            value={form.senha} 
            onChange={e => setForm({ ...form, senha: e.target.value })} 
            placeholder="Mínimo 6 caracteres"
            required 
          />
          <Btn type="submit" loading={loading} className={styles.btn}>
            Concluir Inscrição
          </Btn>
        </form>
      </Card>
    </div>
  );
}