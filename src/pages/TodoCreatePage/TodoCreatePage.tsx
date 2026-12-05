import {useState} from "react";
import {useNavigate} from "react-router";
import {addTodo} from "../../service/todoService.ts";
import {ErrorMessage} from "../../components/ErrorMessage/ErrorMessage.tsx";
import {TodoForm} from "../../components/TodoForm/TodoForm.tsx";

export function TodoCreatePage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(name: string, value: string) {
    try {
      await addTodo(name, value);
      navigate("/todos/list");
    } catch {
      setError("Could not create the todo");
    }
  }

  return (
    <>
      <ErrorMessage message={error}/>
      <TodoForm submitLabel="Add" onSubmit={handleCreate} onCancel={() => navigate("/todos")}/>
    </>
  );
}
