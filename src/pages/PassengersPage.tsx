import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MAX_TICKETS } from '../shared/config/order';
import { ROUTES } from '../shared/config/routes';
import { PageTitle } from '../shared/ui/PageTitle';
import { MOCK_TRIP_DETAILS } from '../mocks/order';
import { MOCK_PASSENGERS } from '../mocks/passengers';
import { TripDetails } from '../features/trip-details/TripDetails';
import { AddPassengerButton, PassengerCard } from '../features/passenger-form/PassengerCard';
import {
  createPassenger,
  validatePassenger,
  type PassengerDraft,
} from '../features/passenger-form/model';

interface PassengerEntry {
  id: number;
  draft: PassengerDraft;
  open: boolean;
}

let nextId = 0;

function createEntry(draft: PassengerDraft, open: boolean): PassengerEntry {
  nextId += 1;
  return { id: nextId, draft, open };
}

export function PassengersPage() {
  const navigate = useNavigate();
  const [passengers, setPassengers] = useState(() =>
    MOCK_PASSENGERS.map((draft, index) => createEntry(draft, index < 2)),
  );

  function handleChange(id: number, draft: PassengerDraft) {
    setPassengers((list) => list.map((item) => (item.id === id ? { ...item, draft } : item)));
  }

  function handleToggle(id: number) {
    setPassengers((list) =>
      list.map((item) => (item.id === id ? { ...item, open: !item.open } : item)),
    );
  }

  function handleRemove(id: number) {
    setPassengers((list) => list.filter((item) => item.id !== id));
  }

  function handleAdd() {
    setPassengers((list) => [
      ...list.map((item) => ({ ...item, open: false })),
      createEntry(createPassenger(), true),
    ]);
  }

  function handleNext(id: number) {
    setPassengers((list) => {
      const position = list.findIndex((item) => item.id === id);
      return list.map((item, index) => {
        if (index === position) return { ...item, open: false };
        if (index === position + 1) return { ...item, open: true };
        return item;
      });
    });
  }

  const unfinished: string[] = [];
  passengers.forEach((item, index) => {
    if (Object.keys(validatePassenger(item.draft)).length > 0) {
      unfinished.push(`пассажир ${index + 1}`);
    }
  });
  const hasUnfinished = unfinished.length > 0;

  return (
    <>
      <PageTitle title="Пассажиры" />
      <TripDetails data={MOCK_TRIP_DETAILS} />
      <section aria-labelledby="passengers-title">
        <h1 className="visually-hidden" id="passengers-title">
          Пассажиры
        </h1>
        {passengers.map((item, index) => (
          <PassengerCard
            key={item.id}
            index={index + 1}
            value={item.draft}
            open={item.open}
            onChange={(draft) => handleChange(item.id, draft)}
            onToggle={() => handleToggle(item.id)}
            onRemove={passengers.length > 1 ? () => handleRemove(item.id) : undefined}
            onNext={() => handleNext(item.id)}
          />
        ))}
        {passengers.length < MAX_TICKETS && <AddPassengerButton onClick={handleAdd} />}
        <div className="order-next">
          {hasUnfinished && (
            <p className="order-next__hint" id="passengers-missing">
              Заполните данные: {unfinished.join(', ')}
            </p>
          )}
          <button
            className="button button_variant_primary order-next__button"
            type="button"
            disabled={hasUnfinished}
            aria-describedby={hasUnfinished ? 'passengers-missing' : undefined}
            onClick={() => void navigate(ROUTES.payment)}
          >
            Далее
          </button>
        </div>
      </section>
    </>
  );
}
