import type { SeatClass, TrainRoute } from '../../entities/train/types';
import type { Range } from '../../shared/ui/RangeSlider';

export interface TimeFilter {
  departure: Range;
  arrival: Range;
}

export interface TrainFilters {
  dateThere: string;
  dateBack: string;
  classes: Record<SeatClass, boolean>;
  wifi: boolean;
  express: boolean;
  price: Range;
  there: TimeFilter;
  back: TimeFilter;
}

export const FULL_DAY: Range = [0, 24];
export const PRICE_BOUNDS: Range = [0, 10000];

export function createFilters(price: Range = PRICE_BOUNDS): TrainFilters {
  return {
    dateThere: '',
    dateBack: '',
    classes: { first: false, second: false, third: false, fourth: false },
    wifi: false,
    express: false,
    price,
    there: { departure: FULL_DAY, arrival: FULL_DAY },
    back: { departure: FULL_DAY, arrival: FULL_DAY },
  };
}

export type SortKey = 'date' | 'price' | 'duration';

function toHours(time: string): number {
  const [h = 0, m = 0] = time.split(':').map(Number);
  return h + m / 60;
}

function toMinutes(duration: string): number {
  const [h = 0, m = 0] = duration.split(':').map((part) => Number(part.trim()));
  return h * 60 + m;
}

export function minPrice(route: TrainRoute): number {
  return Math.min(...route.seats.map((seat) => seat.minPrice));
}

function inRange(value: number, [from, to]: Range): boolean {
  return value >= from && value <= to;
}

export function filterRoutes(routes: readonly TrainRoute[], filters: TrainFilters): TrainRoute[] {
  const wanted = (Object.keys(filters.classes) as SeatClass[]).filter(
    (key) => filters.classes[key],
  );

  return routes.filter((route) => {
    if (wanted.length && !wanted.every((cls) => route.seats.some((s) => s.seatClass === cls))) {
      return false;
    }
    if (filters.wifi && !route.amenities.wifi) return false;
    if (filters.express && !route.amenities.express) return false;
    if (!inRange(minPrice(route), filters.price)) return false;
    if (!inRange(toHours(route.there.from.time), filters.there.departure)) return false;
    if (!inRange(toHours(route.there.to.time), filters.there.arrival)) return false;
    if (route.back) {
      if (!inRange(toHours(route.back.from.time), filters.back.departure)) return false;
      if (!inRange(toHours(route.back.to.time), filters.back.arrival)) return false;
    }
    return true;
  });
}

const SORTERS: Record<SortKey, (route: TrainRoute) => number> = {
  date: (route) => toHours(route.there.from.time),
  price: minPrice,
  duration: (route) => toMinutes(route.there.duration),
};

export function sortRoutes(routes: readonly TrainRoute[], key: SortKey): TrainRoute[] {
  const getValue = SORTERS[key];
  return [...routes].sort((a, b) => getValue(a) - getValue(b));
}

export function priceBounds(routes: readonly TrainRoute[]): Range {
  if (!routes.length) return PRICE_BOUNDS;
  const all = routes.flatMap((route) => route.seats.map((seat) => seat.minPrice));
  return [Math.min(...all), Math.max(...all)];
}
