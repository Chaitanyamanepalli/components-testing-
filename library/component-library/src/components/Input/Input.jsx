import styles from "./Input.module.css";
import { useId } from "react";

const Input = ({
  label,
  placeholder,
  type = "text",
  error,
  value,
  onChange,
  helperText,
  id,
  className = "",
  ...rest
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helpId = `${inputId}-help`;
  const hasError = Boolean(error);

  return (
    <div className={`${styles.field} ${className}`.trim()}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>

      <div className={styles.control}>
        <input
          id={inputId}
          className={styles.input}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={hasError}
          aria-describedby={hasError || helperText ? helpId : undefined}
          data-error={hasError}
          {...rest}
        />
      </div>

      <p id={helpId} className={`${styles.help} ${hasError ? styles.error : ""}`.trim()}>
        {hasError ? error : helperText}
      </p>
    </div>
  );
};

export default Input;