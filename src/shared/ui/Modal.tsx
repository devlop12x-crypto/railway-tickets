import { type ReactNode } from 'react';
import './Modal.css';

interface ModalProps {
  open: boolean;
  onClose: () => void;

  variant: 'error' | 'info';
  title?: string;
  children: ReactNode;
}
export function Modal({ open, onClose, variant, title, children }: ModalProps) {
  if (!open) return null;

  const isError = variant === 'error';

  return (
    <div className="modal-backdrop">
      <div
        className={`modal modal_variant_${variant}`}
        role="dialog"
        aria-modal="true"
        aria-label={title ?? (isError ? 'Ошибка' : 'Информация')}
      >
        <div className="modal__head">
          <span className="modal__icon" aria-hidden="true">
            {isError ? '!' : 'i'}
          </span>
        </div>
        <div className="modal__body">
          {title && <h2 className="modal__title">{title}</h2>}
          <div className="modal__text">{children}</div>
        </div>
        <div className="modal__footer">
          <button
            className="button button_variant_outline modal__close"
            type="button"
            onClick={onClose}
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
