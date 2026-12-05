import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router";
import type {Todo} from "../../model/Todo.ts";
import {deleteTodo, readTodo, updateTodo} from "../../service/todoService.ts";
import {Button} from "../../components/Button/Button.tsx";
import {ErrorMessage} from "../../components/ErrorMessage/ErrorMessage.tsx";
import {TodoForm} from "../../components/TodoForm/TodoForm.tsx";
import styles from "./TodoDetailsPage.module.css";

export function TodoDetailsPage() {
  const {todoId = ""} = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState<Todo | null>(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    readTodo(todoId)
      .then(setTodo)
      .catch(() => setError(`Error reading todo with id ${todoId}`));
  }, [todoId]);

  async function handleUpdate(name: string, value: string) {
    try {
      const updated = await updateTodo(todoId, name, value);
      setTodo(updated);
      setEditing(false);
      setError(null);
    } catch {
      setError("Could not save the todo");
    }
  }

  async function handleDelete() {
    try {
      await deleteTodo(todoId);
      navigate("/todos/list");
    } catch {
      setError("Could not delete the todo");
    }
  }

  return (
    <>
      <ErrorMessage message={error}/>
      {todo && (editing
          ? <TodoForm
            initialName={todo.name}
            initialValue={todo.value}
            submitLabel="Save"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(false)}
          />
          : <div className={styles.content}>
            <h2 className={styles.name}>{todo.name}</h2>
            <p className={styles.value}>{todo.value}</p>
            <div className={styles.actions}>
              <Button variant="secondary" onClick={() => setEditing(true)}>Edit</Button>
              <Button variant="danger" onClick={handleDelete}>Delete</Button>
            </div>
          </div>
      )}
    </>
  );
}
