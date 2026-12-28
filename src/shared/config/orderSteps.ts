export const ORDER_STEPS = ['Билеты', 'Пассажиры', 'Оплата', 'Проверка'] as const;

export type OrderStep = 1 | 2 | 3 | 4;

export interface RouteHandle {
  step?: OrderStep;
}
