import type { CSSProperties } from 'react';
import { Icon } from '../../shared/ui/Icon';
import type { SeatClass } from '../train/types';
import { isSeatOnSale, seatTier, type CoachDetails } from './coach';
import './CoachScheme.css';

interface CoachSchemeProps {
  type: SeatClass;
  coach: CoachDetails;
  selected: ReadonlySet<number>;
  onToggle: (seat: number) => void;
}

interface SeatProps extends CoachSchemeProps {
  number: number;
  style?: CSSProperties;
}

const COMPARTMENTS = [0, 1, 2, 3, 4, 5, 6, 7];
const TIER_LABELS = { upper: 'верхнее', lower: 'нижнее', side: 'боковое', single: '' } as const;

function Seat({ type, number, coach, selected, onToggle, style }: SeatProps) {
  const isFree = isSeatOnSale(type, coach, number);
  const isSelected = selected.has(number);
  const tier = TIER_LABELS[seatTier(type, number)];

  let status = 'занято';
  const classes = ['coach-scheme__seat'];
  if (isSelected) {
    status = 'выбрано';
    classes.push('coach-scheme__seat_selected');
  } else if (isFree) {
    status = 'свободно';
  } else {
    classes.push('coach-scheme__seat_taken');
  }

  return (
    <button
      className={classes.join(' ')}
      type="button"
      style={style}
      disabled={!isFree && !isSelected}
      aria-pressed={isSelected}
      aria-label={`Место ${number}${tier ? `, ${tier}` : ''}, ${status}`}
      onClick={() => onToggle(number)}
    >
      {number}
    </button>
  );
}

function Compartments(props: CoachSchemeProps) {
  const isLux = props.type === 'first';

  return (
    <div className="coach-scheme__compartments">
      {COMPARTMENTS.map((index) => {
        const benches = isLux
          ? [[index * 2 + 1], [index * 2 + 2]]
          : [
              [index * 4 + 2, index * 4 + 1],
              [index * 4 + 4, index * 4 + 3],
            ];

        return (
          <div key={index} className="coach-scheme__compartment">
            {benches.map((seats) => (
              <div
                key={seats[0]}
                className={`coach-scheme__bench${isLux ? ' coach-scheme__bench_single' : ''}`}
              >
                {seats.map((seat) => (
                  <Seat key={seat} number={seat} {...props} />
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Corridor(props: CoachSchemeProps) {
  return (
    <div className="coach-scheme__corridor">
      {COMPARTMENTS.map((index) => (
        <div key={index} className="coach-scheme__corridor-cell">
          {props.type === 'third' &&
            [33 + index * 2, 34 + index * 2].map((seat) => (
              <Seat key={seat} number={seat} {...props} />
            ))}
        </div>
      ))}
    </div>
  );
}

function SeatedHall(props: CoachSchemeProps) {
  const seats: { number: number; row: number; column: number }[] = [];

  for (let column = 1; column <= 16; column += 1) {
    seats.push({ number: column * 2, row: 1, column }, { number: column * 2 - 1, row: 2, column });
    if (column === 1) seats.push({ number: 33, row: 5, column });
    else if (column === 16) seats.push({ number: 62, row: 5, column });
    else
      seats.push(
        { number: 30 + column * 2, row: 4, column },
        { number: 31 + column * 2, row: 5, column },
      );
  }

  return (
    <div className="coach-scheme__hall">
      {seats.map(({ number, row, column }) => (
        <Seat
          key={number}
          number={number}
          style={{ gridRow: row, gridColumn: column }}
          {...props}
        />
      ))}
    </div>
  );
}

export function CoachScheme({ type, coach, selected, onToggle }: CoachSchemeProps) {
  const seatsProps = { type, coach, selected, onToggle };

  return (
    <div className="coach-scheme" role="group" aria-label={`Схема вагона ${coach.number}`}>
      <span className="coach-scheme__number">{coach.number}</span>
      <div className="coach-scheme__body">
        <div className="coach-scheme__end coach-scheme__end_start" aria-hidden="true">
          <Icon className="coach-scheme__wc" name="wc" size={22} />
          <Icon className="coach-scheme__conductor" name="person" size={26} />
        </div>

        {type === 'fourth' ? (
          <SeatedHall {...seatsProps} />
        ) : (
          <>
            <Compartments {...seatsProps} />
            <Corridor {...seatsProps} />
          </>
        )}

        <div className="coach-scheme__end coach-scheme__end_finish" aria-hidden="true">
          <Icon className="coach-scheme__wc" name="wc" size={22} />
          <Icon className="coach-scheme__smoke" name="smokeFree" size={20} />
          <Icon className="coach-scheme__trash" name="trash" size={16} />
        </div>
      </div>
    </div>
  );
}
