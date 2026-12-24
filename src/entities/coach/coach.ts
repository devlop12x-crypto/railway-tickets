import type { SeatClass } from '../train/types';

export type ServiceId = 'ac' | 'wifi' | 'linens' | 'food';
export type ServiceOffer = number | 'included' | 'none';
export type ServiceState = 'off' | 'on' | 'included' | 'none';

export interface CoachPrices {
  upper?: number;
  lower?: number;
  side?: number;
  single?: number;
}

export interface CoachDetails {
  number: string;
  prices: CoachPrices;
  available: ReadonlySet<number>;
  watching: number;
  services: Record<ServiceId, ServiceOffer>;
}

export type CoachSet = readonly CoachDetails[];

export type SeatTier = 'upper' | 'lower' | 'side' | 'single';

export function seatTier(type: SeatClass, seat: number): SeatTier {
  if (type === 'first' || type === 'fourth') return 'single';
  if (type === 'third' && seat > 32) return 'side';
  return seat % 2 === 0 ? 'upper' : 'lower';
}

export function seatPrice(type: SeatClass, prices: CoachPrices, seat: number): number | undefined {
  const tier = seatTier(type, seat);
  return tier === 'single' ? prices.single : prices[tier];
}

export function countByTier(type: SeatClass, seats: Iterable<number>): Record<SeatTier, number> {
  const result: Record<SeatTier, number> = { upper: 0, lower: 0, side: 0, single: 0 };
  for (const seat of seats) result[seatTier(type, seat)] += 1;
  return result;
}

export function totalPrice(type: SeatClass, prices: CoachPrices, seats: Iterable<number>): number {
  let sum = 0;
  for (const seat of seats) sum += seatPrice(type, prices, seat) ?? 0;
  return sum;
}

export function isSeatOnSale(type: SeatClass, coach: CoachDetails, seat: number): boolean {
  return coach.available.has(seat) && seatPrice(type, coach.prices, seat) !== undefined;
}
