export const ROUTES = {
  home: '/',
  trains: '/trains',
  seats: '/seats',
  passengers: '/passengers',
  payment: '/payment',
  confirmation: '/confirmation',
  success: '/success',
  loading: '/loading',
} as const;

export const ANCHORS = {
  about: 'about',
  howItWorks: 'how-it-works',
  reviews: 'reviews',
  contacts: 'contacts',
} as const;

type Anchor = (typeof ANCHORS)[keyof typeof ANCHORS];

export interface NavItem {
  label: string;
  anchor: Anchor;
  scope: 'home' | 'page';
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'О нас', anchor: ANCHORS.about, scope: 'home' },
  { label: 'Как это работает', anchor: ANCHORS.howItWorks, scope: 'home' },
  { label: 'Отзывы', anchor: ANCHORS.reviews, scope: 'home' },
  { label: 'Контакты', anchor: ANCHORS.contacts, scope: 'page' },
];
