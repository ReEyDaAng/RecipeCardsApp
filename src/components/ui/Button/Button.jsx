import clsx from "../../../utils/clsx";
import styles from "./Button.module.css";

function Button({ variant = "primary", size, disabled, onClick, children, ...rest }) {
  const className = clsx(
    styles[variant] || styles.primary,
    size && styles[size]
  );

  return (
    <button
      className={className}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
