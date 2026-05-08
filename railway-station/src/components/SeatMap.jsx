import { useState, useEffect } from 'react';
import styles from './SeatMap.module.css';
import { getBookedSeats } from '../services/BookingService';

function SeatMap({ wagon, trainId, selectedSeats, onSeatsChange }) {
  const [bookedFromStorage, setBookedFromStorage] = useState([]);

  useEffect(() => {
    const stored = getBookedSeats(trainId, wagon.id);
    setBookedFromStorage(stored);
  }, [trainId, wagon.id]);

  const allBooked = [
    ...wagon.bookedSeats,
    ...bookedFromStorage,
  ];

  function getSeatStatus(seatNumber) {
    if (allBooked.includes(seatNumber)) return 'booked';
    if (selectedSeats.includes(seatNumber)) return 'selected';
    return 'free';
  }

  function handleSeatClick(seatNumber) {
    const status = getSeatStatus(seatNumber);
    if (status === 'booked') return;

    if (status === 'selected') {
      onSeatsChange(selectedSeats.filter((s) => s !== seatNumber));
    } else {
      onSeatsChange([...selectedSeats, seatNumber]);
    }
  }

  const seats = Array.from({ length: wagon.totalSeats }, (_, i) => i + 1);

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>
        Схема місць — Вагон {wagon.id} ({wagon.type})
      </h2>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={`${styles.legendBox} ${styles.free}`} />
          <span>Вільне</span>
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.legendBox} ${styles.selected}`} />
          <span>Обране</span>
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.legendBox} ${styles.booked}`} />
          <span>Заброньоване</span>
        </div>
      </div>

      <div className={styles.grid}>
        {seats.map((seatNumber) => {
          const status = getSeatStatus(seatNumber);
          return (
            <button
              key={seatNumber}
              className={`${styles.seat} ${styles[status]}`}
              onClick={() => handleSeatClick(seatNumber)}
              disabled={status === 'booked'}
            >
              {seatNumber}
            </button>
          );
        })}
      </div>

      {selectedSeats.length > 0 && (
        <div className={styles.selected_info}>
          Обрано місць: <strong>{selectedSeats.length}</strong> —
          місця: <strong>{selectedSeats.sort((a, b) => a - b).join(', ')}</strong>
        </div>
      )}
    </div>
  );
}

export default SeatMap;