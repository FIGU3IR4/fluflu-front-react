// Caminho: src/services/laudoService.js
// Descrição: Gestão técnica de laudos e diagnósticos emitidos
import { api } from './api';

export const laudoService = {
  async emitirLaudo(agId, diagnostico, prescricao, token) {
    return api(`/laudos/agendamento/${agId}`, {
      method: 'POST',
      body: JSON.stringify({ diagnostico, prescricao })
    }, token);
  },
  async buscarLaudo(agId, token) {
    return api(`/laudos/agendamento/${agId}`, { method: 'GET' }, token);
  }
};