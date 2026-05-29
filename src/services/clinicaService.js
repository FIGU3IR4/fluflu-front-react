// Caminho: src/services/clinicaService.js
// Descrição: Gestão cadastral de clínicas, médicos, serviços fornecidos e portfólio de produtos
import { api } from './api';

export const clinicaService = {
  async cadastrarClinica(form) {
    return api('/clinicas/cadastro', { method: 'POST', body: JSON.stringify(form) });
  },
  async listarVeterinarios(id) {
    return api(`/clinicas/${id}/veterinarios`, { method: 'GET' });
  },
  async listarServicos(id) {
    return api(`/clinicas/${id}/servicos`, { method: 'GET' });
  },
  async listarProdutos(id) {
    return api(`/clinicas/${id}/produtos`, { method: 'GET' });
  },
  async adicionarVeterinario(form, token) {
    return api('/clinicas/veterinarios', { method: 'POST', body: JSON.stringify(form) }, token);
  },
  async adicionarServico(form, token) {
    return api('/clinicas/servicos', { method: 'POST', body: JSON.stringify(form) }, token);
  },
  async adicionarProduto(form, token) {
    return api('/clinicas/produtos', { method: 'POST', body: JSON.stringify(form) }, token);
  }
};