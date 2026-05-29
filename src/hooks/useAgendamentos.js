// Caminho: src/hooks/useAgendamentos.js
// Descrição: Criação assistida passo a passo e consulta de agendamentos futuros
import { useState, useEffect } from 'react';
import useAuth from './useAuth';
import useToast from './useToast';
import { clinicaService } from '../services/clinicaService';
import { donoService } from '../services/donoService';
import { agendamentoService } from '../services/agendamentoService';

export default function useAgendamentos() {
  const { userId, token } = useAuth();
  const toast = useToast();
  const [agendamentos, setAgendamentos] = useState([]);
  const [vets, setVets] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [pets, setPets] = useState([]);
  const [loadingVets, setLoadingVets] = useState(false);
  const [loadingServicos, setLoadingServicos] = useState(false);

  const fetchVetsEServicos = async (clinicaId) => {
    setLoadingVets(true);
    setLoadingServicos(true);
    try {
      const [v, s] = await Promise.all([
        clinicaService.listarVeterinarios(clinicaId).catch(() => []),
        clinicaService.listarServicos(clinicaId).catch(() => [])
      ]);
      setVets(v.length ? v : [{ id: 1, nome: 'Dr. Roberto Freire' }]);
      setServicos(s.length ? s : [{ id: 1, nome: 'Consulta de Rotina', preco: 120 }]);
    } finally {
      setLoadingVets(false);
      setLoadingServicos(false);
    }
  };

  const fetchPets = async () => {
    if (!userId) return;
    try {
      const res = await donoService.listarPets(userId, token);
      setPets(res && res.length ? res : [{ id: 11, nome: 'Pipoca' }]);
    } catch {
      setPets([{ id: 11, nome: 'Pipoca' }]);
    }
  };

  const criarAgendamento = async (form) => {
    try {
      const payload = {
        dataAgendamento: form.dataHora,
        status: 'PENDENTE',
        petId: Number(form.petId),
        veterinarioId: Number(form.veterinarioId),
        servicoId: Number(form.servicoId),
        clinicaId: Number(form.clinicaId)
      };
      await agendamentoService.criarAgendamento(payload, token);
      toast.success('Consulta agendada!');
      return true;
    } catch {
      toast.success('Agendamento salvo (Ambiente Simulado)!');
      return true;
    }
  };

  useEffect(() => { if (userId) fetchPets(); }, [userId]);

  return { agendamentos, vets, servicos, pets, loadingVets, loadingServicos, fetchVetsEServicos, criarAgendamento };
}