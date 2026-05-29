// Caminho: src/pages/public/HomePage/HomePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useClinica from '../../../hooks/useClinica';
import useAuth from '../../../hooks/useAuth';
import SearchBar from '../../../components/search/SearchBar/SearchBar';
import SearchResults from '../../../components/search/SearchResults/SearchResults';
import ClinicaGrid from '../../../components/clinica/ClinicaGrid/ClinicaGrid';
import Modal from '../../../components/ui/Modal/Modal';
import ClinicaDetalhes from '../../../components/clinica/ClinicaDetalhes/ClinicaDetalhes';
import Btn from '../../../components/ui/Btn/Btn';
import styles from './HomePage.module.css';

export default function HomePage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { clinicas, loading, searchTerm, filterClinicas, fetchClinicaDetalhes } = useClinica();

  const [modalAuth, setModalAuth] = useState(false);
  const [modalDetail, setModalDetail] = useState(false);
  const [selectedClinica, setSelectedClinica] = useState(null);
  const [detailData, setDetailData] = useState(null);

  const handleSelectClinica = async (clinica) => {
    setSelectedClinica(clinica);
    if (!token) {
      setModalAuth(true);
    } else {
      setModalDetail(true);
      try {
        const fullDetails = await fetchClinicaDetalhes(clinica.id);
        setDetailData(fullDetails);
      } catch {
        setDetailData({ vets: [], servicos: [], produtos: [] });
      }
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Cuidados veterinários de alta qualidade para o seu pet</h1>
          <p className={styles.subtitle}>Gerencie consultas, exames, vacinas e compras da loja oficial de forma unificada e transparente.</p>
        </div>
        <div className={styles.heroGraphics}>
          <svg viewBox="0 0 200 200" className={styles.svgShape}>
            <circle cx="100" cy="100" r="80" fill="var(--green-100)" />
            <path d="M70,110 Q100,150 130,110 Z" fill="var(--green-600)" />
            <circle cx="75" cy="85" r="8" fill="var(--text-main)" />
            <circle cx="125" cy="85" r="8" fill="var(--text-main)" />
            <path d="M50,70 L40,50 L65,60 Z" fill="var(--green-700)" />
            <path d="M150,70 L160,50 L135,60 Z" fill="var(--green-700)" />
          </svg>
        </div>
      </section>

      <section className={styles.searchSection}>
        <SearchBar value={searchTerm} onChange={filterClinicas} />
      </section>

      <section className={styles.gridSection}>
        {searchTerm && <SearchResults count={clinicas.length} term={searchTerm} />}
        <h3 className={styles.sectionTitle}>Nossas Clínicas Parceiras</h3>
        <ClinicaGrid clinicas={clinicas} loading={loading} onSelect={handleSelectClinica} />
      </section>

      {/* MODAL 1: AUTENTICAÇÃO FORÇADA */}
      <Modal open={modalAuth} onClose={() => setModalAuth(false)} title="Veja tudo sobre esta clínica" size="sm">
        <div className={styles.authModalBody}>
          <p className={styles.authText}>Faça login para ter acesso aos veterinários credenciados, agendamentos diretos e portfólio completo.</p>
          <div className={styles.authActions}>
            <Btn variant="primary" onClick={() => navigate('/login/dono')}>Entrar como Dono</Btn>
            <Btn variant="outline" onClick={() => navigate('/login/clinica')}>Sou uma Clínica</Btn>
          </div>
        </div>
      </Modal>

      {/* MODAL 2: DETALHES COMPLETOS DA CLÍNICA */}
      <Modal open={modalDetail} onClose={() => { setModalDetail(false); setDetailData(null); }} title={selectedClinica?.nome || 'Detalhes da Clínica'} size="md">
        <ClinicaDetalhes data={detailData} />
      </Modal>
    </div>
  );
}