import styles from "./Alert.module.css";

const Alert = ({
  type = "info",
  message,
  onClose,
}) => {
  const safeType = ["success", "warning", "error", "info"].includes(type)
    ? type
    : "info";

  const icons = {
    success: "✓",
    warning: "!",
    error: "×",
    info: "i",
  };

  return (
    <div className={styles.alert} data-type={safeType} role="alert" aria-live="polite">
      <span className={styles.icon} aria-hidden="true">
        {icons[safeType]}
      </span>

      <p className={styles.message}>{message}</p>

      {onClose ? (
        <button className={styles.closeButton} type="button" onClick={onClose} aria-label="Dismiss alert">
          ×
        </button>
      ) : null}
    </div>
  );
};

export default Alert;