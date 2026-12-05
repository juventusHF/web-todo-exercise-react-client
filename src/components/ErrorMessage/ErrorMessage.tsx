import styles from "./ErrorMessage.module.css";

type ErrorMessageProps = {
  message: string | null;
}

export function ErrorMessage({message}: ErrorMessageProps) {
  if (!message) {
    return null;
  }

  return <p className={styles.content}>{message}</p>;
}
