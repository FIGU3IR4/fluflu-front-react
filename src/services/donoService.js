// Caminho: src/services/donoService.js
// Descrição: Integração das ações dos tutores de animais
import { api } from './api';

export const donoService = {
  async cadastrarDono(form) {
    return api('/donos/cadastro', { method: 'POST', body: JSON.stringify(form) });
  },
  async cadastrarPet(form, token) {
    return api('/donos/pets', { method: 'POST', body: JSON.stringify(form) }, token);
  },
  async listarPets(donoId, token) {
    return api(`/donos/${donoId}/pets`, { method: 'GET' }, token);
  }
};