import {type SubmitEvent, useState} from "react";
import {Button} from "../Button/Button.tsx";
import styles from "./TodoForm.module.css";

type TodoFormProps = {
  initialName?: string;
  initialValue?: string;
  submitLabel: string;
  onSubmit: (name: string, value: string) => void;
  onCancel: () => void;
}

export function TodoForm({initialName = "", initialValue = "", submitLabel, onSubmit, onCancel}: TodoFormProps) {
  const [name, setName] = useState(initialName);
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(name, value);
  }

  return (
    <form className={styles.content} onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required/>
      <input placeholder="Value" value={value} onChange={e => setValue(e.target.value)} required/>
      <div className={styles.buttons}>
        <Button type="submit">{submitLabel}</Button>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
