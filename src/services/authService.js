// Caminho: src/services/authService.js
// Descrição: Chamadas REST de autenticação corporativa e de usuários comuns
import { api } from './api';

export const authService = {
  async loginDono(payload) {
    return api('/auth/dono/login', { method: 'POST', body: JSON.stringify(payload) });
  },
  async loginClinica(payload) {
    return api('/auth/clinica/login', { method: 'POST', body: JSON.stringify(payload) });
  }
};