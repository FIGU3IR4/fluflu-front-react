// Caminho: src/router/AppRouter.jsx
// Descrição: Definição da malha de roteamento central com react-router-dom v6
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import RoleRoute from './RoleRoute';

// Layouts
import PublicLayout from '../components/layout/PublicLayout/PublicLayout';
import PrivateLayout from '../components/layout/PrivateLayout/PrivateLayout';

// Páginas Públicas
import HomePage from '../pages/public/HomePage/HomePage';
import LoginDonoPage from '../pages/public/LoginDonoPage/LoginDonoPage';
import LoginClinicaPage from '../pages/public/LoginClinicaPage/LoginClinicaPage';
import CadastroDonoPage from '../pages/public/CadastroDonoPage/CadastroDonoPage';
import CadastroClinicaPage from '../pages/public/CadastroClinicaPage/CadastroClinicaPage';
// 1. Importando a nova página pública de Produtos
import ProdutosPublicPage from '../pages/public/ProdutosPage/ProdutosPage';

// Páginas Dono
import DashboardDonoPage from '../pages/dono/DashboardDonoPage/DashboardDonoPage';
import PetsPage from '../pages/dono/PetsPage/PetsPage';
import AgendamentosDonoPage from '../pages/dono/AgendamentosDonoPage/AgendamentosDonoPage';
import PedidosPage from '../pages/dono/PedidosPage/PedidosPage';

// Páginas Clínica
import DashboardClinicaPage from '../pages/clinica/DashboardClinicaPage/DashboardClinicaPage';
import VeterinariosPage from '../pages/clinica/VeterinariosPage/VeterinariosPage';
import ServicosPage from '../pages/clinica/ServicosPage/ServicosPage';
import ProdutosClinicaPage from '../pages/clinica/ProdutosPage/ProdutosPage'; // Renomeei no import para não dar conflito com a pública
import AgendamentosClinicaPage from '../pages/clinica/AgendamentosClinicaPage/AgendamentosClinicaPage';
import LaudosPage from '../pages/clinica/LaudosPage/LaudosPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
        <Route path="/login/dono" element={<PublicLayout><LoginDonoPage /></PublicLayout>} />
        <Route path="/login/clinica" element={<PublicLayout><LoginClinicaPage /></PublicLayout>} />
        <Route path="/cadastro/dono" element={<PublicLayout><CadastroDonoPage /></PublicLayout>} />
        <Route path="/cadastro/clinica" element={<PublicLayout><CadastroClinicaPage /></PublicLayout>} />
        <Route path="/perfil-clinica/:id" element={<PublicLayout><HomePage /></PublicLayout>} />
        
        {/* 2. Adicionando a Rota para a Vitrine de Produtos */}
        <Route path="/produtos" element={<PublicLayout><ProdutosPublicPage /></PublicLayout>} />

        {/* Rotas Seguras Dono */}
        <Route path="/dono/*" element={
          <PrivateRoute>
            <RoleRoute allowedRole="ROLE_DONO">
              <PrivateLayout>
                <Routes>
                  <Route path="dashboard" element={<DashboardDonoPage />} />
                  <Route path="pets" element={<PetsPage />} />
                  <Route path="agendamentos" element={<AgendamentosDonoPage />} />
                  <Route path="pedidos" element={<PedidosPage />} />
                  <Route path="*" element={<Navigate to="dashboard" replace />} />
                </Routes>
              </PrivateLayout>
            </RoleRoute>
          </PrivateRoute>
        } />

        {/* Rotas Seguras Clínica */}
        <Route path="/clinica/*" element={
          <PrivateRoute>
            <RoleRoute allowedRole="ROLE_CLINICA">
              <PrivateLayout>
                <Routes>
                  <Route path="dashboard" element={<DashboardClinicaPage />} />
                  <Route path="veterinarios" element={<VeterinariosPage />} />
                  <Route path="servicos" element={<ServicosPage />} />
                  {/* Usando o nome renomeado no import para a área de gestão da clínica */}
                  <Route path="produtos" element={<ProdutosClinicaPage />} /> 
                  <Route path="agendamentos" element={<AgendamentosClinicaPage />} />
                  <Route path="laudos" element={<LaudosPage />} />
                  <Route path="*" element={<Navigate to="dashboard" replace />} />
                </Routes>
              </PrivateLayout>
            </RoleRoute>
          </PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}