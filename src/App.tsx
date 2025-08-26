
import React, { useEffect, useState } from "react";
import { useAuthenticator } from '@aws-amplify/ui-react';
import { generateClient } from "aws-amplify/data";
import { schema } from "./models/schema"; // import your schema

const client = generateClient({ schema }); // pass schema here

export default function App() { 
        const { signOut } = useAuthenticator();
  const [todos, setTodos] = useState<any[]>([]);

  useEffect(() => {
    if (!client.models.Todo) {
      console.error("Todo model is undefined in client.models");
      return;
    }

    const sub = client.models.Todo.observeQuery().subscribe({
      next: ({ items }) => setTodos(items),
    });

    return () => sub.unsubscribe();
  }, []);

  function createTodo() {
    const name = window.prompt("Todo name");
    if (!name) return;
    const description = window.prompt("Todo description") || "";
    client.models.Todo.create({ name, description });
  }

    
  function deleteTodo(id: string) {
    client.models.Todo.delete({ id })
  }

  return (
    <main style={{ padding: "20px" }}>
      <h1>✅ Amplify To-do App Running</h1>
      <button onClick={createTodo}>+ New Todo</button>
      <ul>
        {todos.map((todo) => (
          <li 
          onClick={() => deleteTodo(todo.id)}
          key={todo.id}>
            <strong>{todo.name}</strong>: {todo.description}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "20px" }}>
        🥳 App successfully hosted. Create a new todo.
      </div>
            <button onClick={signOut}>Sign out</button>
    </main>
  );
}
