import {isRouteErrorResponse, useNavigate, useRouteError} from "react-router";
import {Button} from "../../components/Button/Button.tsx";
import {ErrorMessage} from "../../components/ErrorMessage/ErrorMessage.tsx";
import styles from "./ErrorPage.module.css";

export function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  // an unknown URL gives a route error response like "404 Not Found"
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : String(error);

  return (
    <div className={styles.content}>
      <h2 className={styles.title}>Something went wrong</h2>
      <ErrorMessage message={message}/>
      <div className={styles.actions}>
        <Button onClick={() => navigate("/todos/list")}>Back to the list</Button>
      </div>
    </div>
  );
}
