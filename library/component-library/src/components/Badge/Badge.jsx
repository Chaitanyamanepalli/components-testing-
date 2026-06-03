import styles from "./Badge.module.css";

const Badge = ({
  text,
  color = "neutral",
  size = "medium",
}) => {
  const safeColor = ["neutral", "blue", "green", "amber", "red", "violet", "slate"].includes(color)
    ? color
    : "neutral";

  const safeSize = ["small", "medium", "large"].includes(size)
    ? size
    : "medium";

  return (
    <span
      className={styles.badge}
      data-color={safeColor}
      data-size={safeSize}
    >
      {text}
    </span>
  );
};

export default Badge;