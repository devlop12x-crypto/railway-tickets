import { ICONS, type IconName } from './icons';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string | undefined;
}

export function Icon({ name, size = 24, className }: IconProps) {
  const { viewBox, paths } = ICONS[name];
  const parts = viewBox.split(' ');
  const width = Math.round((size * Number(parts[2] || 1)) / Number(parts[3] || 1));

  return (
    <svg
      className={className}
      width={width}
      height={size}
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
