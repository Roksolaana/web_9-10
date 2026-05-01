import TrainList from '../components/TrainList';
import trains from '../data/trains';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🚄</span>
          <span className={styles.logoText}>Railway<span className={styles.logoAccent}>UA</span></span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.headerSub}>Система продажу залізничних квитків</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Знайди свій рейс</h1>
          <p className={styles.subtitle}>
            Переглядай розклад, обирай вагон і броніюй квитки онлайн
          </p>
        </div>

        <TrainList trains={trains} />
      </main>

      <footer className={styles.footer}>
        <span>© 2025 RailwayUA — навчальний проєкт</span>
      </footer>
    </div>
  );
}

export default Home;