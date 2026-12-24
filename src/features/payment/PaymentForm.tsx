import { useRef, useState, type SubmitEvent } from 'react';
import { maskPhone, type FieldError } from '../../shared/lib/validation';
import { PAYMENT_FIELDS, validatePayment, type PaymentField, type PaymentValues } from './model';
import './PaymentForm.css';

interface PaymentFormProps {
  id: string;
  value: PaymentValues;
  onChange: (next: PaymentValues) => void;
  onSubmit: (values: PaymentValues) => void;
}

const PERSON_FIELDS = [
  { name: 'lastName', label: 'Фамилия', autoComplete: 'family-name' },
  { name: 'firstName', label: 'Имя', autoComplete: 'given-name' },
  { name: 'patronymic', label: 'Отчество', autoComplete: 'additional-name' },
] as const;

const PAYMENT_METHODS = [
  { value: 'online', label: 'Онлайн' },
  { value: 'cash', label: 'Наличными' },
] as const;

const ONLINE_SYSTEMS = ['Банковской картой', 'PayPal', 'Visa QIWI Wallet'];

function ErrorText({ id, error }: { id: string; error: FieldError }) {
  return (
    <p className="payment-form__error" id={id}>
      {error.message}
      {error.example && (
        <>
          . Пример: <b>{error.example}</b>
        </>
      )}
    </p>
  );
}

export function PaymentForm({ id, value, onChange, onSubmit }: PaymentFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [touched, setTouched] = useState<ReadonlySet<PaymentField>>(new Set());
  const [submitted, setSubmitted] = useState(false);

  const errors = validatePayment(value);

  function fieldId(field: PaymentField) {
    return `${id}-${field}`;
  }

  function errorId(field: PaymentField) {
    return `${id}-${field}-error`;
  }

  function shownError(field: PaymentField) {
    return submitted || touched.has(field) ? errors[field] : undefined;
  }

  function markTouched(field: PaymentField) {
    setTouched((prev) => new Set(prev).add(field));
  }

  function invalidProps(field: PaymentField) {
    const invalid = Boolean(shownError(field));
    return {
      'aria-invalid': invalid ? true : undefined,
      'aria-describedby': invalid ? errorId(field) : undefined,
    };
  }

  function inputClass(field: PaymentField) {
    return `input${shownError(field) ? ' input_invalid' : ''}`;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const first = PAYMENT_FIELDS.find((field) => errors[field]);
    if (!first) {
      onSubmit(value);
      return;
    }
    formRef.current?.querySelector<HTMLElement>(`#${fieldId(first)}`)?.focus();
  }

  const phoneError = shownError('phone');
  const emailError = shownError('email');
  const methodError = shownError('method');

  return (
    <form
      className="order-card payment-form"
      id={id}
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
    >
      <header className="order-card__head order-card__head_plain">
        <h2 className="order-card__title">Персональные данные</h2>
      </header>
      <div className="order-card__section payment__personal">
        <div className="payment__names">
          {PERSON_FIELDS.map(({ name, label, autoComplete }) => {
            const error = shownError(name);
            return (
              <div key={name} className="field">
                <label className="field__label field__label_strong" htmlFor={fieldId(name)}>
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
                {error && <ErrorText id={errorId(name)} error={error} />}
              </div>
            );
          })}
        </div>

        <div className="field payment__contact">
          <label className="field__label field__label_strong" htmlFor={fieldId('phone')}>
            Контактный телефон
          </label>
          <input
            className={inputClass('phone')}
            id={fieldId('phone')}
            type="tel"
            autoComplete="tel"
            placeholder="+7 ___ ___ __ __"
            inputMode="tel"
            value={value.phone}
            onChange={(event) => onChange({ ...value, phone: maskPhone(event.target.value) })}
            onBlur={() => markTouched('phone')}
            {...invalidProps('phone')}
          />
          {phoneError && <ErrorText id={errorId('phone')} error={phoneError} />}
        </div>

        <div className="field payment__contact">
          <label className="field__label field__label_strong" htmlFor={fieldId('email')}>
            E-mail
          </label>
          <input
            className={inputClass('email')}
            id={fieldId('email')}
            type="email"
            autoComplete="email"
            placeholder="inbox@gmail.ru"
            value={value.email}
            onChange={(event) => onChange({ ...value, email: event.target.value })}
            onBlur={() => markTouched('email')}
            {...invalidProps('email')}
          />
          {emailError && <ErrorText id={errorId('email')} error={emailError} />}
        </div>
      </div>

      <header className="order-card__head order-card__head_plain payment__method-head">
        <h2 className="order-card__title">Способ оплаты</h2>
      </header>
      <fieldset
        className="payment__fieldset"
        aria-describedby={methodError ? errorId('method') : undefined}
      >
        <legend className="visually-hidden">Способ оплаты</legend>
        {PAYMENT_METHODS.map(({ value: method, label }) => (
          <div key={method} className={`order-card__section payment__${method}`}>
            <label
              className={`checkbox payment__method${value.method === method ? ' payment__method_checked' : ''}`}
            >
              <input
                className="checkbox__input"
                type="radio"
                id={method === 'online' ? fieldId('method') : undefined}
                name={`${id}-method`}
                value={method}
                checked={value.method === method}
                onChange={() => onChange({ ...value, method })}
              />
              {label}
            </label>
            {method === 'online' && (
              <ul className="payment__systems">
                {ONLINE_SYSTEMS.map((system) => (
                  <li key={system}>{system}</li>
                ))}
              </ul>
            )}
            {method === 'cash' && methodError && (
              <div className="payment__method-error">
                <ErrorText id={errorId('method')} error={methodError} />
              </div>
            )}
          </div>
        ))}
      </fieldset>
    </form>
  );
}
