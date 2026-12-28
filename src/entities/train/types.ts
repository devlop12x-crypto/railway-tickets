export type SeatClass = 'first' | 'second' | 'third' | 'fourth';

export const SEAT_CLASS_LABELS: Record<SeatClass, string> = {
  fourth: 'Сидячий',
  third: 'Плацкарт',
  second: 'Купе',
  first: 'Люкс',
};

export interface TripPoint {
  time: string;
  city: string;
  station: string;
}

export interface TripLeg {
  from: TripPoint;
  to: TripPoint;
  duration: string;
}

export interface TrainRoute {
  id: string;
  trainNumber: string;
  origin?: string;
  fromCity: string;
  toCity: string;
  trainName?: string;
  there: TripLeg;
  back?: TripLeg;
  seats: { seatClass: SeatClass; count: number; minPrice: number }[];
  amenities: { wifi: boolean; express: boolean; food: boolean };
}

export interface LastTicket {
  id: string;
  from: { city: string; station: string };
  to: { city: string; station: string };
  minPrice: number;
}
