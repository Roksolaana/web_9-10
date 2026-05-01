import { useNavigate } from 'react-router-dom';
import styles from './TrainCard.module.css';

function formatDateTime(dateStr) {
  const date = new Date(dateStr);
  return {
    date: date.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    time: date.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }),
  };
}

function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} год ${m} хв`;
}

function TrainCard({ train }) {
  const navigate = useNavigate();
  const departure = formatDateTime(train.departureTime);
  const arrival = formatDateTime(train.arrivalTime);
  const freeSeats = train.wagons.reduce(
    (acc, w) => acc + (w.totalSeats - w.bookedSeats.length), 0
  );

  return (
    <div className={styles.card}>
      {/* Верхня смужка з номером і місцями */}
      <div className={styles.header}>
        <div className={styles.trainBadge}>
          <span className={styles.trainIcon}>🚂</span>
          <span>Потяг №{train.number}</span>
        </div>
        <div className={styles.seatsBadge}>
          <span className={styles.seatsCount}>{freeSeats}</span>
          <span className={styles.seatsLabel}>вільних місць</span>
        </div>
      </div>

      {/* Маршрут */}
      <div className={styles.route}>
        <div className={styles.cityBlock}>
          <span className={styles.time}>{departure.time}</span>
          <span className={styles.cityName}>{train.from}</span>
          <span className={styles.date}>{departure.date}</span>
        </div>

        <div className={styles.middle}>
          <span className={styles.duration}>{formatDuration(train.durationMinutes)}</span>
          <div className={styles.trackLine}>
            <div className={styles.dot} />
            <div className={styles.dash} />
            <div className={styles.dot} />
          </div>
        </div>

        <div className={`${styles.cityBlock} ${styles.right}`}>
          <span className={styles.time}>{arrival.time}</span>
          <span className={styles.cityName}>{train.to}</span>
          <span className={styles.date}>{arrival.date}</span>
        </div>
      </div>

      {/* Нижня частина */}
      <div className={styles.footer}>
        <div className={styles.wagons}>
          {train.wagons.map((w) => (
            <span key={w.id} className={styles.wagonBadge}>{w.type}</span>
          ))}
        </div>
        <button
          className={styles.btn}
          onClick={() => navigate(`/booking/${train.id}`)}
        >
          Обрати місця →
        </button>
      </div>
    </div>
  );
}

export default TrainCard;