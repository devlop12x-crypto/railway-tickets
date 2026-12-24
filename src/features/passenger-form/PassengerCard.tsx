import { useRef, useState } from 'react';
import { Icon } from '../../shared/ui/Icon';
import {
  changeDocument,
  changeTicketType,
  FIELD_ORDER,
  firstError,
  MASKS,
  validatePassenger,
  type DocumentType,
  type PassengerDraft,
  type PassengerField,
  type TicketType,
} from './model';
import './PassengerCard.css';

interface PassengerCardProps {
  index: number;
  value: PassengerDraft;
  onChange: (next: PassengerDraft) => void;
  open: boolean;
  onToggle: () => void;
  onRemove?: (() => void) | undefined;
  onNext: () => void;
  forceErrors?: boolean;
}

const NAME_FIELDS = [
  { name: 'lastName', label: 'Фамилия', autoComplete: 'family-name' },
  { name: 'firstName', label: 'Имя', autoComplete: 'given-name' },
  { name: 'patronymic', label: 'Отчество', autoComplete: 'additional-name' },
] as const;

const GENDERS = [
  { value: 'male', letter: 'м', label: 'Мужской' },
  { value: 'female', letter: 'ж', label: 'Женский' },
] as const;

export function PassengerCard({
  index,
  value,
  onChange,
  open,
  onToggle,
  onRemove,
  onNext,
  forceErrors,
}: PassengerCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [touched, setTouched] = useState<ReadonlySet<PassengerField>>(new Set());
  const [checked, setChecked] = useState(false);

  const idPrefix = `passenger-${index}`;
  const statusId = `${idPrefix}-status`;
  const errors = validatePassenger(value);
  const isValid = Object.keys(errors).length === 0;
  const isPassport = value.document === 'passport';

  function fieldId(field: PassengerField) {
    return `${idPrefix}-${field}`;
  }

  function hasVisibleError(field: PassengerField) {
    return Boolean((checked || forceErrors || touched.has(field)) && errors[field]);
  }

  function markTouched(field: PassengerField) {
    setTouched((prev) => new Set(prev).add(field));
  }

  function invalidProps(field: PassengerField) {
    const invalid = hasVisibleError(field);
    return {
      'aria-invalid': invalid ? true : undefined,
      'aria-describedby': invalid ? statusId : undefined,
    };
  }

  function inputClass(field: PassengerField, extra = '') {
    return `input input_size_s${extra}${hasVisibleError(field) ? ' input_invalid' : ''}`;
  }

  function handleNext() {
    if (isValid) {
      onNext();
      return;
    }
    setChecked(true);
    const field = firstError(errors)?.[0];
    if (field) {
      cardRef.current?.querySelector<HTMLElement>(`#${fieldId(field)}`)?.focus();
    }
  }

  const shownField = FIELD_ORDER.find((field) => hasVisibleError(field));
  const shownError = shownField ? errors[shownField] : undefined;

  if (!open) {
    return (
      <article
        className="order-card passenger passenger_collapsed"
        aria-labelledby={`${idPrefix}-title`}
      >
        <header className="order-card__head">
          <button
            className="passenger__toggle"
            type="button"
            aria-expanded={false}
            aria-label={`Развернуть: пассажир ${index}`}
            onClick={onToggle}
          />
          <h2 className="order-card__title" id={`${idPrefix}-title`}>
            Пассажир {index}
            {isValid && <span className="passenger__done"> — {value.lastName}, готово</span>}
          </h2>
          {onRemove && (
            <button
              className="passenger__remove"
              type="button"
              aria-label={`Удалить пассажира ${index}`}
              onClick={onRemove}
            >
              <Icon name="close" size={18} />
            </button>
          )}
        </header>
      </article>
    );
  }

  return (
    <article className="order-card passenger" aria-labelledby={`${idPrefix}-title`} ref={cardRef}>
      <header className="order-card__head">
        <button
          className="passenger__toggle passenger__toggle_open"
          type="button"
          aria-expanded
          aria-label={`Свернуть: пассажир ${index}`}
          onClick={onToggle}
        />
        <h2 className="order-card__title" id={`${idPrefix}-title`}>
          Пассажир {index}
        </h2>
        {onRemove && (
          <button
            className="passenger__remove"
            type="button"
            aria-label={`Удалить пассажира ${index}`}
            onClick={onRemove}
          >
            <Icon name="close" size={18} />
          </button>
        )}
      </header>

      <div className="order-card__section passenger__main">
        <label className="visually-hidden" htmlFor={`${idPrefix}-type`}>
          Тип билета
        </label>
        <select
          className="select passenger__type"
          id={`${idPrefix}-type`}
          value={value.type}
          onChange={(event) => onChange(changeTicketType(value, event.target.value as TicketType))}
        >
          <option value="adult">Взрослый</option>
          <option value="child">Детский</option>
        </select>

        <div className="passenger__names">
          {NAME_FIELDS.map(({ name, label, autoComplete }) => (
            <div key={name} className="field">
              <label className="field__label" htmlFor={fieldId(name)}>
                {label}
              </label>
              <input
                className={inputClass(name)}
                id={fieldId(name)}
                autoComplete={autoComplete}
                value={value[name]}
                onChange={(event) => onChange({ ...value, [name]: event.target.value })}
                onBlur={() => markTouched(name)}
                {...invalidProps(name)}
              />
            </div>
          ))}
        </div>

        <div className="passenger__row">
          <fieldset
            className={`field passenger__gender${hasVisibleError('gender') ? ' passenger__gender_invalid' : ''}`}
            {...invalidProps('gender')}
          >
            <legend className="field__label">Пол</legend>
            <div className="gender">
              {GENDERS.map((option) => (
                <label key={option.value} className="gender__option">
                  <input
                    className="gender__input"
                    type="radio"
                    id={option.value === 'male' ? fieldId('gender') : undefined}
                    name={`${idPrefix}-gender`}
                    value={option.value}
                    checked={value.gender === option.value}
                    onChange={() => onChange({ ...value, gender: option.value })}
                    onBlur={() => markTouched('gender')}
                  />
                  <span className="gender__letter" aria-hidden="true">
                    {option.letter}
                  </span>
                  <span className="visually-hidden">{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field passenger__birth">
            <label className="field__label" htmlFor={fieldId('birthDate')}>
              Дата рождения
            </label>
            <input
              className={inputClass('birthDate')}
              id={fieldId('birthDate')}
              inputMode="numeric"
              placeholder="ДД.ММ.ГГГГ"
              value={value.birthDate}
              onChange={(event) =>
                onChange({ ...value, birthDate: MASKS.birthDate(event.target.value) })
              }
              onBlur={() => markTouched('birthDate')}
              {...invalidProps('birthDate')}
            />
          </div>
        </div>

        <label className="checkbox passenger__mobility">
          <input
            className="checkbox__input"
            type="checkbox"
            checked={value.limitedMobility}
            onChange={(event) => onChange({ ...value, limitedMobility: event.target.checked })}
          />
          ограниченная подвижность
        </label>
      </div>

      <div
        className={`order-card__section passenger__docs${isPassport ? '' : ' passenger__docs_birth'}`}
      >
        <div className="field">
          <label className="field__label" htmlFor={`${idPrefix}-doc`}>
            Тип документа
          </label>
          <select
            className="select select_size_s"
            id={`${idPrefix}-doc`}
            value={value.document}
            onChange={(event) =>
              onChange(changeDocument(value, event.target.value as DocumentType))
            }
          >
            <option value="passport">Паспорт РФ</option>
            <option value="birth">Свидетельство о рождении</option>
          </select>
        </div>
        {isPassport && (
          <div className="field">
            <label className="field__label" htmlFor={fieldId('series')}>
              Серия
            </label>
            <input
              className={inputClass('series', ' passenger__mask')}
              id={fieldId('series')}
              inputMode="numeric"
              placeholder="_ _ _ _"
              value={value.series}
              onChange={(event) => onChange({ ...value, series: MASKS.series(event.target.value) })}
              onBlur={() => markTouched('series')}
              {...invalidProps('series')}
            />
          </div>
        )}
        <div className="field">
          <label className="field__label" htmlFor={fieldId('number')}>
            Номер
          </label>
          <input
            className={inputClass('number', isPassport ? ' passenger__mask' : '')}
            id={fieldId('number')}
            inputMode={isPassport ? 'numeric' : 'text'}
            placeholder={isPassport ? '_ _ _ _ _ _' : 'VIII-ЫП-123456'}
            value={value.number}
            onChange={(event) =>
              onChange({
                ...value,
                number: (isPassport ? MASKS.passportNumber : MASKS.certificate)(event.target.value),
              })
            }
            onBlur={() => markTouched('number')}
            {...invalidProps('number')}
          />
        </div>
      </div>

      {shownError ? (
        <footer className="order-card__footer passenger__status passenger__status_error">
          <p className="passenger__message" id={statusId} role="alert">
            <span className="passenger__status-icon" aria-hidden="true">
              <Icon name="close" size={16} />
            </span>
            <span>
              {shownError.message}
              {shownError.example && (
                <>
                  <br />
                  Пример: <b>{shownError.example}</b>
                </>
              )}
            </span>
          </p>
        </footer>
      ) : (
        <footer
          className={`order-card__footer${isValid ? ' passenger__status passenger__status_success' : ''}`}
        >
          {isValid && (
            <p className="passenger__message" role="status">
              <span className="passenger__status-icon" aria-hidden="true">
                <Icon name="check" size={18} />
              </span>
              Готово
            </p>
          )}
          <button
            className="button button_variant_outline passenger__next"
            type="button"
            onClick={handleNext}
          >
            Следующий пассажир
          </button>
        </footer>
      )}
    </article>
  );
}

export function AddPassengerButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="order-card passenger-stub passenger-stub_add"
      type="button"
      onClick={onClick}
    >
      <span className="passenger-stub__label">Добавить пассажира</span>
      <Icon className="passenger-stub__plus" name="add" size={30} />
    </button>
  );
}
