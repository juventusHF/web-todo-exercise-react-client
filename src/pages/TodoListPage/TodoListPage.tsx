import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import type {Todo} from "../../model/Todo.ts";
import {readTodos} from "../../service/todoService.ts";
import {ErrorMessage} from "../../components/ErrorMessage/ErrorMessage.tsx";
import styles from "./TodoListPage.module.css";

export function TodoListPage() {
  const navigate = useNavigate();
  // null until the todos are loaded
  const [todos, setTodos] = useState<Todo[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    readTodos()
      .then(setTodos)
      .catch(() => setError("Could not load the todos"));
  }, []);

  return (
    <>
      <ErrorMessage message={error}/>
      {todos && (todos.length === 0
          ? <p className={styles.empty}>No todos yet.</p>
          : <table className={styles.content}>
            <tbody>{
              todos.map(todo =>
                <tr key={todo.id} className={styles.row} onClick={() => navigate(`/todos/${todo.id}`)}>
                  <td className={styles.name}>{todo.name}</td>
                  <td className={styles.value}>{todo.value}</td>
                </tr>
              )
            }
            </tbody>
          </table>
      )}
    </>
  );
}
