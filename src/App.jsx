// Caminho: src/App.jsx
// Descrição: Inicializador global de contexts e provedor do roteador
import React from 'react'
import { AuthProvider } from './contexts/AuthContext'
import { ToastProvider } from './contexts/ToastContext'
import AppRouter from './router/AppRouter'
import ToastContainer from './components/ui/Toast/Toast'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppRouter />
        <ToastContainer />
      </ToastProvider>
    </AuthProvider>
  )
}