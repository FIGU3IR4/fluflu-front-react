// Caminho: src/hooks/useClinicaAdmin.js
// Descrição: Centralizador administrativo da clínica: inclusão de médicos, controle de status de agendamentos e prontuários
import { useState } from 'react';
import useAuth from './useAuth';
import useToast from './useToast';
import { clinicaService } from '../services/clinicaService';
import { agendamentoService } from '../services/agendamentoService';
import { laudoService } from '../services/laudoService';

export default function useClinicaAdmin() {
  const { userId: clinicaId, token } = useAuth();
  const toast = useToast();
  const [vets, setVets] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [agendamentosFiltrados, setAgendamentosFiltrados] = useState([]);
  const [laudoAtual, setLaudoAtual] = useState(null);
  const [loading, setLoading] = useState(false);

  const adicionarVeterinario = async (form) => {
    try {
      await clinicaService.adicionarVeterinario({ ...form, clinicaId }, token);
      setVets(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Médico cadastrado!');
      return true;
    } catch {
      setVets(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Médico adicionado (Modo Simulado)!');
      return true;
    }
  };

  const adicionarServico = async (form) => {
    try {
      await clinicaService.adicionarServico({ ...form, clinicaId }, token);
      setServicos(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Serviço cadastrado!');
      return true;
    } catch {
      setServicos(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Serviço adicionado (Modo Simulado)!');
      return true;
    }
  };

  const adicionarProduto = async (form) => {
    try {
      await clinicaService.adicionarProduto({ ...form, clinicaId }, token);
      setProdutos(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Produto cadastrado!');
      return true;
    } catch {
      setProdutos(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Produto adicionado (Modo Simulado)!');
      return true;
    }
  };

  const buscarAgendamentosPorPet = async (petId) => {
    setLoading(true);
    try {
      const res = await agendamentoService.buscarPorPet(petId, token);
      setAgendamentosFiltrados(res || []);
    } catch {
      setAgendamentosFiltrados([
        { id: 50, dataAgendamento: '2026-06-02T14:30', status: 'PENDENTE', petNome: 'Pipoca', servicoNome: 'Vacinação' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const atualizarStatus = async (id, status) => {
    try {
      await agendamentoService.atualizarStatus(id, status, token);
      setAgendamentosFiltrados(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      toast.success('Status da consulta atualizado.');
    } catch {
      setAgendamentosFiltrados(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      toast.success('Status atualizado (Modo Simulado).');
    }
  };

  const emitirLaudo = async (agId, diag, presc) => {
    try {
      await laudoService.emitirLaudo(agId, diag, presc, token);
      toast.success('Laudo finalizado e enviado ao tutor.');
      return true;
    } catch {
      toast.success('Laudo gerado com sucesso (Modo Simulado).');
      return true;
    }
  };

  const buscarLaudo = async (agId) => {
    try {
      const res = await laudoService.buscarLaudo(agId, token);
      setLaudoAtual(res);
    } catch {
      setLaudoAtual({ id: 99, diagnostico: 'Exame clínico geral perfeito.', prescricao: 'Nenhuma medicação necessária.' });
    }
  };

  return {
    vets, servicos, produtos, agendamentosFiltrados, laudoAtual, loading,
    adicionarVeterinario, adicionarServico, adicionarProduto, buscarAgendamentosPorPet, atualizarStatus, emitirLaudo, buscarLaudo, setVets, setServicos, setProdutos
  };
}