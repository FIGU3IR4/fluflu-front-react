// Caminho: src/hooks/useClinica.js
// Descrição: Gerencia estados de buscas, catalogação de clínicas e carregamento de abas informativas
import { useState, useEffect } from 'react';
import { clinicaService } from '../services/clinicaService';

export default function useClinica() {
  const [clinicas, setClinicas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchClinicas = async () => {
    setLoading(true);
    try {
      const ids = [1, 2, 3, 4, 5];
      const results = await Promise.all(
        ids.map(id =>
          fetch(`http://localhost:8080/clinicas/${id}`)
            .then(res => res.ok ? res.json() : null)
            .catch(() => null)
        )
      );
      const filtered = results.filter(Boolean);
      if (filtered.length === 0) {
        setClinicas([
          { id: 1, nome: 'FluFlu Pet Matriz', endereco: 'Av. Conselheiro Aguiar, Recife - PE', especialidade: 'Clínico Geral' },
          { id: 2, nome: 'Hospital Veterinário Cão Feliz', endereco: 'Rua das Pernambucanas, Recife - PE', especialidade: 'Pediatria e UTI' }
        ]);
      } else {
        setClinicas(filtered);
      }
    } catch (err) {
      setError('Erro ao listar clínicas.');
    } finally {
      setLoading(false);
    }
  };

  const filterClinicas = (term) => setSearchTerm(term);

  const fetchClinicaDetalhes = async (id) => {
    setLoading(true);
    try {
      const [vets, servicos, produtos] = await Promise.all([
        clinicaService.listarVeterinarios(id).catch(() => []),
        clinicaService.listarServicos(id).catch(() => []),
        clinicaService.listarProdutos(id).catch(() => [])
      ]);
      return { vets, servicos, produtos };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchClinicas(); }, []);

  const computedClinicas = clinicas.filter(c =>
    c.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.endereco.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return { clinicas: computedClinicas, loading, error, searchTerm, filterClinicas, fetchClinicaDetalhes };
}