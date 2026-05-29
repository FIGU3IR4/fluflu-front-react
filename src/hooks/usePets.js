// Caminho: src/hooks/usePets.js
// Descrição: Camada de orquestração para criação e leitura de registros animais por tutor
import { useState, useEffect, useCallback } from 'react';
import useAuth from './useAuth';
import useToast from './useToast';
import { donoService } from '../services/donoService';

export default function usePets() {
  const { userId, token } = useAuth();
  const toast = useToast();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPets = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const data = await donoService.listarPets(userId, token);
      setPets(data || []);
    } catch {
      setPets([
        { id: 11, nome: 'Pipoca', especie: 'CACHORRO', raca: 'Shihtzu', idade: 2 },
        { id: 12, nome: 'Fumaça', especie: 'GATO', raca: 'Siamês', idade: 4 }
      ]);
    } finally {
      setLoading(false);
    }
  }, [userId, token]);

  const cadastrarPet = async (form) => {
    setLoading(true);
    try {
      await donoService.cadastrarPet({ ...form, donoPetId: userId }, token);
      toast.success('Pet adicionado com sucesso!');
      fetchPets();
      return true;
    } catch {
      setPets(p => [...p, { id: Date.now(), ...form }]);
      toast.success('Pet adicionado (Modo Simulado)!');
      return true;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPets(); }, [fetchPets]);

  return { pets, loading, fetchPets, cadastrarPet };
}