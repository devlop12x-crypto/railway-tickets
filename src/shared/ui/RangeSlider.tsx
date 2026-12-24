import type { CSSProperties } from 'react';
import './RangeSlider.css';

export type Range = readonly [number, number];

interface RangeSliderProps {
  min: number;
  max: number;
  step?: number;
  value: Range;
  onChange: (value: Range) => void;
  
  label: string;
  format?: (value: number) => string;
  
  size: 'price' | 'time';
}


export function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  label,
  format = String,
  size,
}: RangeSliderProps) {
  
  const [from, to] = value;
  const fromPercent = ((from - min) / (max - min)) * 100;
  const toPercent = ((to - min) / (max - min)) * 100;
  const style = {
    '--from': `${fromPercent}%`,
    '--to': `${toPercent}%`,
  } as CSSProperties;
  const showMax = toPercent < 82;

  return (
    <div className={`range range_size_${size}`} style={style}>
      <div className="range__track">
        <div className="range__fill" />
        <input
          className="range__input"
          type="range"
          min={min}
          max={max}
          step={step}
          value={from}
          aria-label={`${label}: от`}
          style={from >= to && from > (min + max) / 2 ? { zIndex: 2 } : undefined}
          aria-valuetext={format(from)}
          onChange={(event) => onChange([Math.min(Number(event.target.value), to), to])}
        />
        <input
          className="range__input"
          type="range"
          min={min}
          max={max}
          step={step}
          value={to}
          aria-label={`${label}: до`}
          aria-valuetext={format(to)}
          onChange={(event) => onChange([from, Math.max(Number(event.target.value), from)])}
        />
      </div>
      <div className="range__scale" aria-hidden="true">
        <span className="range__value range__value_from">{format(from)}</span>
        <span className="range__value range__value_to">{format(to)}</span>
        {showMax && <span className="range__max">{format(max)}</span>}
      </div>
    </div>
  );
}
