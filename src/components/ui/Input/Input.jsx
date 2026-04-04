import styles from "./Input.module.css";

function Input({ label, id, disabled, placeholder, ...rest }) {
  return (
    <div className={styles.wrapper}>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        className={styles.input}
        disabled={disabled}
        placeholder={placeholder}
        {...rest}
      />
    </div>
  );
}

export default Input;
