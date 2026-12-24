import { useEffect, useState } from 'react';
import { searchCities } from '../../api/cities';

const DEBOUNCE_MS = 200;

export function useCitySuggestions(query: string, enabled: boolean): string[] {
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    if (!enabled || !query.trim()) return undefined;

    let cancelled = false;
    const timer = setTimeout(() => {
      void searchCities(query).then((result) => {
        if (!cancelled) setOptions(result);
      });
    }, DEBOUNCE_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, enabled]);

  return enabled && query.trim() ? options : [];
}
