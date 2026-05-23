import { createPortal } from "react-dom";
import type { PropsWithChildren } from "react";
import styles from "./SlideOver.module.css";

interface SlideOverProps extends PropsWithChildren {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function SlideOver({
  isOpen,
  onClose,
  title,
  children,
}: SlideOverProps) {
  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <aside
        className={styles.panel}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Закрыть панель"
          >
            ×
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </aside>
    </div>,
    document.body,
  );
}
