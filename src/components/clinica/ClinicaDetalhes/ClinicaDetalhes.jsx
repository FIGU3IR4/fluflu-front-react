import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import styles from './ClinicaDetalhes.module.css';

export default function ClinicaDetalhes({ data }) {
  const [activeTab, setActiveTab] = useState('servicos');
  const { vets = [], servicos = [], produtos = [] } = data || {};

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        <button className={`${styles.tab} ${activeTab === 'servicos' ? styles.active : ''}`} onClick={() => setActiveTab('servicos')}>Serviços</button>
        <button className={`${styles.tab} ${activeTab === 'vets' ? styles.active : ''}`} onClick={() => setActiveTab('vets')}>Veterinários</button>
        <button className={`${styles.tab} ${activeTab === 'produtos' ? styles.active : ''}`} onClick={() => setActiveTab('produtos')}>Produtos Loja</button>
      </div>
      <div className={styles.panelContent}>
        {activeTab === 'servicos' && (
          <div className={styles.list}>
            {servicos.length ? servicos.map(s => (
              <div key={s.id} className={styles.item}>
                <div><strong>{s.nome}</strong><p className={styles.subtext}>Preço estimado</p></div>
                <span className={styles.price}>R$ {s.preco?.toFixed(2)}</span>
              </div>
            )) : <p className={styles.empty}>Nenhum serviço mapeado para esta unidade.</p>}
          </div>
        )}
        {activeTab === 'vets' && (
          <div className={styles.vetsGrid}>
            {vets.length ? vets.map(v => (
              <div key={v.id} className={styles.vetCard}>
                <div className={styles.vetAvatar}>{v.nome[0]}</div>
                <strong>{v.nome}</strong>
                <p className={styles.subtext}>CRMV Ativo</p>
              </div>
            )) : <p className={styles.empty}>Nenhum médico alocado hoje.</p>}
          </div>
        )}
        {activeTab === 'produtos' && (
          <div className={styles.list}>
            {produtos.length ? produtos.map(p => (
              <div key={p.id} className={styles.item}>
                <div><strong>{p.nome}</strong><p className={styles.subtext}>{p.descricao || 'Disponível em estoque'}</p></div>
                <span className={styles.price}>R$ {p.preco?.toFixed(2)}</span>
              </div>
            )) : <p className={styles.empty}>Nenhum produto cadastrado digitalmente.</p>}
          </div>
        )}
      </div>
    </div>
  );
}