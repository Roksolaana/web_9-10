import styles from './WagonSelector.module.css';

function WagonSelector({ wagons, selectedWagon, onSelect }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Оберіть вагон</h2>
      <div className={styles.list}>
        {wagons.map((wagon) => {
          const freeSeats = wagon.totalSeats - wagon.bookedSeats.length;
          const isSelected = selectedWagon?.id === wagon.id;

          return (
            <button
              key={wagon.id}
              className={`${styles.wagon} ${isSelected ? styles.active : ''}`}
              onClick={() => onSelect(wagon)}
            >
              <span className={styles.wagonNumber}>Вагон {wagon.id}</span>
              <span className={styles.wagonType}>{wagon.type}</span>
              <span className={styles.wagonSeats}>{freeSeats} місць</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default WagonSelector;