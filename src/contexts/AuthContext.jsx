// Caminho: src/contexts/AuthContext.jsx
// Descrição: Provedor de estado de autenticação em memória segura e decodificação manual de JWT
import React, { createContext, useState, useContext } from 'react';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ token: null, role: null, subject: null, userId: null });

  const login = (data) => {
    try {
      const { token, role } = data;
      const payloadBase64 = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/')));
      setAuth({
        token,
        role,
        subject: decodedPayload.sub || decodedPayload.subject,
        userId: decodedPayload.id || decodedPayload.userId
      });
    } catch (err) {
      console.error('Erro ao processar token recebido', err);
    }
  };

  const logout = () => setAuth({ token: null, role: null, subject: null, userId: null });

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);