// Caminho: src/main.jsx
// Descrição: Ponto de entrada principal do ecossistema React 18 e Vite
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)