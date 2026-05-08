const STORAGE_KEY = 'railway_bookings';

export function getBookings() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking) {
  try {
    const bookings = getBookings();
    const newBooking = {
      ...booking,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    return newBooking;
  } catch {
    return null;
  }
}

export function getBookedSeats(trainId, wagonId) {
  try {
    const bookings = getBookings();
    const seats = [];
    bookings.forEach((booking) => {
      if (
        booking.trainId === trainId &&
        booking.wagonId === wagonId
      ) {
        booking.seats.forEach((seat) => seats.push(seat));
      }
    });
    return seats;
  } catch {
    return [];
  }
}

export function isSeatBooked(trainId, wagonId, seatNumber) {
  const booked = getBookedSeats(trainId, wagonId);
  return booked.includes(seatNumber);
}

export function clearBookings() {
  localStorage.removeItem(STORAGE_KEY);
}