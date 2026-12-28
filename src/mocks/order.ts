import type { TripDetailsData } from '../features/trip-details/TripDetails';

export const MOCK_TRIP_DETAILS: TripDetailsData = {
  there: {
    date: '30.08.2018',
    trainNumber: '116С',
    trainRoute: ['Адлер', 'Санкт-Петербург'],
    duration: '9 : 42',
    from: { time: '00:10', date: '30.08.2018', city: 'Москва', station: 'Курский вокзал' },
    to: { time: '09:52', date: '31.08.2018', city: 'Санкт-Петербург', station: 'Ладожский вокзал' },
  },
  back: {
    date: '09.09.2018',
    trainNumber: '116С',
    trainRoute: ['Адлер', 'Санкт-Петербург'],
    duration: '9 : 42',
    from: { time: '00:10', date: '09.09.2018', city: 'Москва', station: 'Курский вокзал' },
    to: { time: '09:52', date: '08.09.2018', city: 'Санкт-Петербург', station: 'Ладожский вокзал' },
  },
  passengers: [
    { label: '2 Взрослых', price: 5840 },
    { label: '1 Ребенок', price: 1920 },
  ],
  total: 7760,
};

export const MOCK_CONFIRM_PASSENGERS = [
  {
    id: 'irina',
    type: 'Взрослый',
    name: 'Мартынюк Ирина Эдуардовна',
    info: [
      ['Пол', 'женский'],
      ['Дата рождения', '17.02.1985'],
      ['Паспорт РФ', '4204 380694'],
    ],
  },
  {
    id: 'kirill',
    type: 'Детский',
    name: 'Мартынюк Кирилл Сергеевич',
    info: [
      ['Пол', 'мужской'],
      ['Дата рождения', '25.01.2006'],
      ['Свидетельство о рождении', 'VIII УН 256319'],
    ],
  },
  {
    id: 'sergey',
    type: 'Взрослый',
    name: 'Мартынюк Сергей Петрович',
    info: [
      ['Пол', 'мужской'],
      ['Дата рождения', '19.06.1982'],
      ['Паспорт РФ', '4204 380694'],
    ],
  },
];
