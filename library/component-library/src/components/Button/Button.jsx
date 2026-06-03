import styles from "./Button.module.css";

const Button = ({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  onClick,
  type = "button",
  className = "",
  ...rest
}) => {
  const safeVariant = ["primary", "secondary", "success", "danger"].includes(variant)
    ? variant
    : "primary";

  const safeSize = ["small", "medium", "large"].includes(size)
    ? size
    : "medium";

  return (
    <button
      type={type}
      className={`${styles.button} ${className}`.trim()}
      data-variant={safeVariant}
      data-size={safeSize}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;