import { useState } from 'react';
import TrainCard from './TrainCard';
import styles from './TrainList.module.css';

function TrainList({ trains }) {
  const [query, setQuery] = useState('');

  const filtered = trains.filter((train) => {
    const q = query.toLowerCase();
    return (
      train.from.toLowerCase().includes(q) ||
      train.to.toLowerCase().includes(q) ||
      train.number.toLowerCase().includes(q)
    );
  });

  return (
    <div className={styles.wrapper}>
      {/* Пошук */}
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.input}
          type="text"
          placeholder="Пошук за містом або номером потяга..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button className={styles.clear} onClick={() => setQuery('')}>✕</button>
        )}
      </div>

      {/* Лічильник результатів */}
      <div className={styles.meta}>
        {query
          ? `Знайдено рейсів: ${filtered.length}`
          : `Всього рейсів: ${trains.length}`}
      </div>

      {/* Список карток */}
      {filtered.length > 0 ? (
        <div className={styles.list}>
          {filtered.map((train) => (
            <TrainCard key={train.id} train={train} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🚉</span>
          <p>Рейсів не знайдено</p>
          <span>Спробуйте інший запит</span>
        </div>
      )}
    </div>
  );
}

export default TrainList;