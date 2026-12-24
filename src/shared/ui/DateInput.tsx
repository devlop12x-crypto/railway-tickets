import { useState } from 'react';
import { formatDate, maskDate, parseDate } from '../lib/date';
import { Calendar } from './Calendar';
import { Icon } from './Icon';
import './DateInput.css';

interface DateInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  min?: Date | undefined;
  invalid?: boolean;
  describedBy?: string | undefined;
  variant: 'search' | 'filter';
}

export function DateInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  min,
  invalid,
  describedBy,
  variant,
}: DateInputProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`date-input date-input_variant_${variant}`}>
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <input
        className="date-input__field"
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(maskDate(event.target.value))}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
      <button
        className="date-input__toggle"
        type="button"
        aria-label={`${label}: выбрать в календаре`}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <Icon name="calendar" size={variant === 'search' ? 40 : 27} />
      </button>
      {open && (
        <div className="date-input__popup">
          <Calendar
            value={parseDate(value)}
            min={min}
            onSelect={(date) => {
              onChange(formatDate(date));
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
