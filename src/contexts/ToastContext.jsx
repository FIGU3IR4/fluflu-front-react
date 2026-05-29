// Caminho: src/contexts/ToastContext.jsx
// Descrição: Mecanismo de reatividade para emissão de Toasts informativos em tempo real
import React, { createContext, useState, useContext, useCallback } from 'react';

export const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const show = useCallback((mensagem, type) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((current) => [...current, { id, mensagem, type }]);
    setTimeout(() => removeToast(id), 4000);
  }, [removeToast]);

  const success = (msg) => show(msg, 'success');
  const error = (msg) => show(msg, 'error');
  const info = (msg) => show(msg, 'info');

  return (
    <ToastContext.Provider value={{ toasts, success, error, info, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);