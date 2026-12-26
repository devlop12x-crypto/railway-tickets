import { useState } from 'react';
import ekaterina from '../../assets/images/reviews/ekaterina.jpg';
import evgeniy from '../../assets/images/reviews/evgeniy.jpg';
import { ANCHORS } from '../../shared/config/routes';
import './Reviews.css';

const DESIGN_REVIEWS = [
  {
    id: 'ekaterina',
    name: 'Екатерина Вальнова',
    photo: ekaterina,
    text: 'Доброжелательные подсказки\nна всех этапах помогут правильно заполнить поля и без затруднений купить авиа или ж/д билет, даже если вы заказываете онлайн билет впервые.',
  },
  {
    id: 'evgeniy',
    name: 'Евгений Стрыкало',
    photo: evgeniy,
    text: 'СМС-сопровождение до посадки\nСразу после оплаты ж/д билетов\nи за 3 часа до отправления мы пришлем вам\nСМС-напоминание о поездке.',
  },
];

const PAGES = [0, 1, 2, 3, 4];
const PER_PAGE = 2;

const REVIEWS = PAGES.flatMap((pageIndex) =>
  DESIGN_REVIEWS.map((review) => ({
    ...review,
    id: `${review.id}-${pageIndex}`,
  })),
);

export function Reviews() {
  const [page, setPage] = useState(0);
  const visible = REVIEWS.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <section className="reviews" id={ANCHORS.reviews} aria-labelledby="reviews-title">
      <div className="container">
        <h2 className="section-title" id="reviews-title">
          Отзывы
        </h2>
        <ul className="reviews__list" aria-live="polite">
          {visible.map(({ id, name, photo, text }) => (
            <li key={id} className="review">
              <img className="review__photo" src={photo} alt="" width={206} height={206} />
              <div>
                <h3 className="review__name">{name}</h3>
                <blockquote className="review__text">{text}</blockquote>
              </div>
            </li>
          ))}
        </ul>
        <div className="reviews__pager" role="group" aria-label="Страницы отзывов">
          {PAGES.map((pageIndex) => (
            <button
              key={pageIndex}
              className={`reviews__dot${pageIndex === page ? ' reviews__dot_active' : ''}`}
              type="button"
              aria-label={`Страница ${pageIndex + 1}`}
              aria-current={pageIndex === page ? 'true' : undefined}
              onClick={() => setPage(pageIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
