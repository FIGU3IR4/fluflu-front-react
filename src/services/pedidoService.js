// Caminho: src/services/pedidoService.js
// Descrição: Submissão e listagem de pedidos de compra da loja pet
import { api } from './api';

export const pedidoService = {
  async criarPedido(body, token) {
    return api('/pedidos', { method: 'POST', body: JSON.stringify(body) }, token);
  },
  async buscarPorDono(donoId, token) {
    return api(`/pedidos/dono/${donoId}`, { method: 'GET' }, token);
  }
};