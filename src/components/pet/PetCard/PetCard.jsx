import React from 'react';
import { Dog, Cat, HelpCircle } from 'lucide-react';
import Card from '../../ui/Card/Card';
import Badge from '../../ui/Badge/Badge';
import styles from './PetCard.module.css';

export default function PetCard({ pet }) {
  const isDog = pet.especie === 'CACHORRO';
  const isCat = pet.especie === 'GATO';

  return (
    <Card className={styles.card}>
      <div className={styles.iconCircle}>
        {isDog && <Dog size={24} />}
        {isCat && <Cat size={24} />}
        {!isDog && !isCat && <HelpCircle size={24} />}
      </div>
      <div className={styles.info}>
        <h4 className={styles.name}>{pet.nome}</h4>
        <p className={styles.desc}>{pet.raca || 'Sem raça definida'}</p>
        <div className={styles.meta}>
          <Badge color="blue">{pet.idade} {pet.idade === 1 ? 'ano' : 'anos'}</Badge>
          <span className={styles.specTag}>{pet.especie}</span>
        </div>
      </div>
    </Card>
  );
}