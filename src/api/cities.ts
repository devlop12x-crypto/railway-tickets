import { MOCK_CITIES } from '../mocks/cities';

const MAX_RESULTS = 10;
const POPULAR = ['Москва', 'Санкт-Петербург'];

function normalize(value: string) {
  return value.toLowerCase().replaceAll('ё', 'е');
}

function rank(city: string) {
  const index = POPULAR.indexOf(city);
  return index === -1 ? POPULAR.length : index;
}

export async function searchCities(query: string): Promise<string[]> {
  const needle = normalize(query.trim());
  if (!needle) return [];

  return MOCK_CITIES.filter((city) => normalize(city).startsWith(needle))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, MAX_RESULTS);
}
