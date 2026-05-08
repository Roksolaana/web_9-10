import { useState } from 'react';
import styles from './BookingForm.module.css';
import { saveBooking } from '../services/BookingService';
import { toast } from 'react-toastify';

function BookingForm({ train, wagon, seats, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Ім'я обов'язкове";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Ім'я занадто коротке";
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Телефон обов\'язковий';
    } else if (!/^\+?[\d\s\-]{10,15}$/.test(form.phone)) {
      newErrors.phone = 'Невірний формат телефону';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email обов\'язковий';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Невірний формат email';
    }

    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    saveBooking({
      trainId: train.id,
      trainNumber: train.number,
      from: train.from,
      to: train.to,
      wagonId: wagon.id,
      wagonType: wagon.type,
      seats,
      name: form.name,
      phone: form.phone,
      email: form.email,
    });

    toast.success(
      `Бронювання успішне! Місця ${seats.join(', ')} у вагоні ${wagon.id}`,
      { position: 'top-right', autoClose: 4000 }
    );

    onSuccess();
  }

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Дані пасажира</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label}>Ім'я та прізвище</label>
          <input
            className={`${styles.input} ${errors.name ? styles.error : ''}`}
            type="text"
            name="name"
            placeholder="Іван Іваненко"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Телефон</label>
          <input
            className={`${styles.input} ${errors.phone ? styles.error : ''}`}
            type="text"
            name="phone"
            placeholder="+380991234567"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className={styles.errorMsg}>{errors.phone}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input
            className={`${styles.input} ${errors.email ? styles.error : ''}`}
            type="text"
            name="email"
            placeholder="ivan@example.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
        </div>

        <div className={styles.summary}>
          <span>Обрано місць: <strong>{seats.length}</strong></span>
          <span>Місця: <strong>{seats.sort((a, b) => a - b).join(', ')}</strong></span>
          <span>Вагон: <strong>{wagon.id} ({wagon.type})</strong></span>
        </div>

        <button
          className={styles.btn}
          type="submit"
          disabled={seats.length === 0}
        >
          Забронювати квиток
        </button>
      </form>
    </div>
  );
}

export default BookingForm;