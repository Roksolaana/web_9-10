import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import trains from '../data/trains';
import WagonSelector from '../components/WagonSelector';
import styles from './Booking.module.css';

function Booking() {
  const { trainId } = useParams();
  const navigate = useNavigate();

  const train = trains.find((t) => t.id === Number(trainId));

  const [selectedWagon, setSelectedWagon] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  if (!train) {
    return (
      <div className={styles.notFound}>
        <p>Потяг не знайдено</p>
        <button onClick={() => navigate('/')}>На головну</button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.back} onClick={() => navigate('/')}>
          ← Назад до рейсів
        </button>
        <div className={styles.trainInfo}>
          <span>Потяг №{train.number}</span>
          <span className={styles.route}>
            {train.from} → {train.to}
          </span>
        </div>
      </header>

      <main className={styles.main}>
        <WagonSelector
          wagons={train.wagons}
          selectedWagon={selectedWagon}
          onSelect={(wagon) => {
            setSelectedWagon(wagon);
            setSelectedSeats([]);
          }}
        />
      </main>
    </div>
  );
}

export default Booking;