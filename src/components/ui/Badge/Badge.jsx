import clsx from "../../../utils/clsx";
import styles from "./Badge.module.css";

function Badge({ variant = "default", children, className, ...rest }) {
  const cls = clsx(styles[variant] || styles.default, className);

  return (
    <span className={cls} {...rest}>
      {children}
    </span>
  );
}

export default Badge;
