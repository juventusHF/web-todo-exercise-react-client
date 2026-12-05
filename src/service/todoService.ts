import type {Todo} from "../model/Todo.ts";

const BASE_URL = "http://localhost:3000/todos";

function checkResponse(response: Response): Response {
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  return response;
}

export async function readTodos(): Promise<Todo[]> {
  const response = checkResponse(await fetch(BASE_URL));
  return response.json();
}

export async function readTodo(id: string): Promise<Todo> {
  const response = checkResponse(await fetch(`${BASE_URL}/${id}`));
  return response.json();
}

export async function addTodo(name: string, value: string): Promise<Todo> {
  const response = checkResponse(await fetch(BASE_URL, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({name, value}),
  }));
  return response.json();
}

export async function updateTodo(id: string, name: string, value: string): Promise<Todo> {
  const response = checkResponse(await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({name, value}),
  }));
  return response.json();
}

export async function deleteTodo(id: string): Promise<void> {
  checkResponse(await fetch(`${BASE_URL}/${id}`, {method: "DELETE"}));
}
