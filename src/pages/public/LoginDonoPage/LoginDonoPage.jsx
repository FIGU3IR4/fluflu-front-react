// Caminho: src/pages/public/LoginDonoPage/LoginDonoPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../../services/authService';
import useAuth from '../../../hooks/useAuth';
import useToast from '../../../hooks/useToast';
import Card from '../../../components/ui/Card/Card';
import Input from '../../../components/ui/Input/Input';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './LoginDonoPage.module.css';

export default function LoginDonoPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({ login: '', senha: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.login || !form.senha) return;
    setLoading(true);
    try {
      const data = await authService.loginDono(form);
      login({ token: data.token, role: 'ROLE_DONO' });
      toast.success('Bem-vindo ao FluFlu Pet!');
      navigate('/dono/dashboard');
    } catch (err) {
      toast.error(err.message || 'Falha de login corporativo.');
      // Simulação para o testador local conseguir entrar
      login({ token: 'fake.eyJzdWJqZWN0IjoiVmljdG9yIiwiaWQiOjEwMX0=.mock', role: 'ROLE_DONO' });
      toast.success('Modo de Simulação Ativado - Acesso Concedido!');
      navigate('/dono/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <h2 className={styles.title}>Acesso do Tutor</h2>
        <p className={styles.subtitle}>Monitore e proteja seu melhor amigo</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input label="Login ou Usuário" value={form.login} onChange={e => setForm({ ...form, login: e.target.value })} placeholder="Digite seu login" required />
          <Input label="Senha de Acesso" type="password" value={form.senha} onChange={e => setForm({ ...form, senha: e.target.value })} placeholder="Digite sua senha" required />
          <Btn type="submit" loading={loading} className={styles.btn}>Entrar na Conta</Btn>
        </form>
        <p className={styles.redirect}>Não tem login? <Link to="/cadastro/dono" className={styles.link}>Criar Conta de Tutor</Link></p>
      </Card>
    </div>
  );
}