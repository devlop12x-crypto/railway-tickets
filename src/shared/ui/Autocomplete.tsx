import { useState, type KeyboardEvent, type ReactNode } from 'react';
import './Autocomplete.css';

interface AutocompleteProps {
  id: string;
  label: string;
  value: string;

  onInputChange: (value: string) => void;

  onSelect: (option: string) => void;
  options: readonly string[];
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string | undefined;
  className?: string;
  children?: ReactNode;
}
export function Autocomplete({
  id,
  label,
  value,
  onInputChange,
  onSelect,
  options,
  placeholder,
  invalid,
  describedBy,
  className = '',
  children,
}: AutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const visible = open && options.length > 0;
  const listId = `${id}-list`;
  const [first] = options;
  const ghost =
    value && first && first.toLowerCase().startsWith(value.toLowerCase()) && first !== value
      ? first.slice(value.length)
      : '';

  const choose = (option: string) => {
    onSelect(option);
    setOpen(false);
    setActive(-1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.min(index + 1, options.length - 1));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
      return;
    }

    if (event.key === 'Enter' && visible && active >= 0) {
      event.preventDefault();
      const selected = options[active];
      if (selected) choose(selected);
      return;
    }

    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }

    if ((event.key === 'Tab' || event.key === 'ArrowRight') && ghost && first) {
      event.preventDefault();
      choose(first);
    }
  };

  return (
    <div className={`autocomplete ${className}`}>
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <div className="autocomplete__control">
        {ghost && (
          <span className="autocomplete__ghost" aria-hidden="true">
            <span className="autocomplete__typed">{value}</span>
            {ghost}
          </span>
        )}
        <input
          className="autocomplete__input"
          id={id}
          type="text"
          role="combobox"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={value}
          aria-expanded={visible}
          aria-controls={listId}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onChange={(event) => {
            onInputChange(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={handleKeyDown}
        />
        {children}
      </div>
      {visible && (
        <ul className="autocomplete__list" role="listbox" aria-label={label} id={listId}>
          {options.map((option, index) => (
            <li
              key={option}
              className={`autocomplete__option${index === active ? ' autocomplete__option_active' : ''}`}
              role="option"
              aria-selected={index === active}

              onMouseDown={(event) => {
                event.preventDefault();
                choose(option);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
