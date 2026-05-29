// Caminho: src/services/api.js
// Descrição: Cliente HTTP nativo (Fetch wrapper) com injeção automática de JWT e tratamento de erros
export const BASE_URL = 'http://localhost:8080';

export async function api(path, options = {}, token = null) {
  const url = `${BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.mensagem || `Falha na requisição com status ${response.status}`);
  }
  return data;
}