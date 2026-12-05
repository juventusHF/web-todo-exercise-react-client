import styles from "./WelcomePage.module.css";

export function WelcomePage() {
  return (
    <p className={styles.content}>
      Welcome to my Todo App!<br/>
      Navigate to <strong>Create</strong> or <strong>List</strong> to add or view todo's
    </p>
  );
}
