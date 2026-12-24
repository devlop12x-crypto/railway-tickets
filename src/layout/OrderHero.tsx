import { SearchForm } from '../features/search/SearchForm';
import './OrderHero.css';

interface OrderHeroProps {
  loading?: boolean;
}

export function OrderHero({ loading = false }: OrderHeroProps) {
  return (
    <section
      className={`page-hero order-hero${loading ? ' order-hero_loading' : ''}`}
      aria-label="Поиск билетов"
    >
      <div className="container">
        <SearchForm variant="compact" loading={loading} />
      </div>
    </section>
  );
}
