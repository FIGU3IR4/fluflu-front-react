// Caminho: src/services/agendamentoService.js
// Descrição: Transações operacionais de consultas e exames agendados
import { api } from './api';

export const agendamentoService = {
  async criarAgendamento(body, token) {
    return api('/agendamentos', { method: 'POST', body: JSON.stringify(body) }, token);
  },
  async buscarPorPet(petId, token) {
    return api(`/agendamentos/pet/${petId}`, { method: 'GET' }, token);
  },
  async atualizarStatus(id, status, token) {
    return api(`/agendamentos/${id}/status?novoStatus=${status}`, { method: 'PATCH' }, token);
  }
};
