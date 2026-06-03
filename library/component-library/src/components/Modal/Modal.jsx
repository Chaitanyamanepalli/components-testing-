import styles from "./Modal.module.css";
import { useEffect, useId } from "react";
import { createPortal } from "react-dom";

const Modal = ({
  isOpen,
  title,
  children,
  onClose,
}) => {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    // Lock body scroll while the dialog is visible so the backdrop feels modal.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div className={styles.overlay} onMouseDown={() => onClose?.()}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>Interactive example</p>
            <h2 className={styles.title} id={titleId}>
              {title}
            </h2>
          </div>

          <button className={styles.closeButton} type="button" onClick={() => onClose?.()} aria-label="Close modal">
            ×
          </button>
        </div>

        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;