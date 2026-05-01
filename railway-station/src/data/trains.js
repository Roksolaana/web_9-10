const trains = [
  {
    id: 1,
    number: "743К",
    from: "Київ",
    to: "Львів",
    departureTime: "2025-06-10T07:30:00",
    arrivalTime: "2025-06-10T13:15:00",
    durationMinutes: 345,
    wagons: [
      { id: 1, type: "Плацкарт", totalSeats: 54, bookedSeats: [3, 7, 12, 25] },
      { id: 2, type: "Купе",     totalSeats: 36, bookedSeats: [1, 5, 18] },
      { id: 3, type: "Люкс",     totalSeats: 18, bookedSeats: [2] },
    ],
  },
  {
    id: 2,
    number: "091Л",
    from: "Львів",
    to: "Одеса",
    departureTime: "2025-06-10T14:00:00",
    arrivalTime: "2025-06-11T05:40:00",
    durationMinutes: 940,
    wagons: [
      { id: 1, type: "Плацкарт", totalSeats: 54, bookedSeats: [1, 2, 3, 4, 10, 22] },
      { id: 2, type: "Купе",     totalSeats: 36, bookedSeats: [6, 7, 30] },
    ],
  },
  {
    id: 3,
    number: "154Ш",
    from: "Харків",
    to: "Київ",
    departureTime: "2025-06-11T06:00:00",
    arrivalTime: "2025-06-11T11:20:00",
    durationMinutes: 320,
    wagons: [
      { id: 1, type: "Купе",     totalSeats: 36, bookedSeats: [2, 14] },
      { id: 2, type: "Люкс",     totalSeats: 18, bookedSeats: [] },
    ],
  },
  {
    id: 4,
    number: "222П",
    from: "Київ",
    to: "Запоріжжя",
    departureTime: "2025-06-11T09:15:00",
    arrivalTime: "2025-06-11T16:00:00",
    durationMinutes: 405,
    wagons: [
      { id: 1, type: "Плацкарт", totalSeats: 54, bookedSeats: [5, 9, 11, 33, 40] },
      { id: 2, type: "Купе",     totalSeats: 36, bookedSeats: [3, 8] },
    ],
  },
  {
    id: 5,
    number: "309І",
    from: "Дніпро",
    to: "Львів",
    departureTime: "2025-06-12T22:00:00",
    arrivalTime: "2025-06-13T09:30:00",
    durationMinutes: 690,
    wagons: [
      { id: 1, type: "Плацкарт", totalSeats: 54, bookedSeats: [] },
      { id: 2, type: "Купе",     totalSeats: 36, bookedSeats: [1] },
      { id: 3, type: "Люкс",     totalSeats: 18, bookedSeats: [4, 9] },
    ],
  },
];

export default trains;