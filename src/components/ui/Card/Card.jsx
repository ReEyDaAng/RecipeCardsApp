import clsx from "../../../utils/clsx";
import styles from "./Card.module.css";

function CardHeader({ children }) {
  return <div className={styles.header}>{children}</div>;
}

function CardTitle({ children }) {
  return <h3 className={styles.title}>{children}</h3>;
}

function CardBody({ children }) {
  return <div className={styles.body}>{children}</div>;
}

function CardFooter({ children }) {
  return <div className={styles.footer}>{children}</div>;
}

function Card({ hoverable, children, className, ...rest }) {
  const cls = clsx(
    styles.card,
    hoverable && styles.hoverable,
    className
  );

  return (
    <article className={cls} {...rest}>
      {children}
    </article>
  );
}

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
