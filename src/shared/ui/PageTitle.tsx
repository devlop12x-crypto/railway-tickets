const SITE_NAME = 'Заказ ж/д билетов';

interface PageTitleProps {
  title?: string;
}

export function PageTitle({ title }: PageTitleProps) {
  return <title>{title ? `${title} — ${SITE_NAME}` : SITE_NAME}</title>;
}
