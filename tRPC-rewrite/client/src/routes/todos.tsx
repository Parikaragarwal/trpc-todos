/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-refresh/only-export-components */
import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import client from '../utils/trpcClient';

type Todo = {
  _id: string;
  task: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export const Route = createFileRoute('/todos')({
  component: TodoPage,
});

function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    async function fetchTodos() {
      const data = await client.todo.getAllTodos.query();
      setTodos(data);
    }

    fetchTodos();
  }, []);

  const handleSubmit = async (
    e: any
  ) => {
    e.preventDefault();

    if (input.trim().length < 3) {
      alert('Todo must be at least 3 characters');
      return;
    }

    const newTodo = await client.todo.addTodo.mutate({
      text: input.trim(),
    });

    setTodos((prev) => [...prev, newTodo]);
    setInput('');
  };

  const handleToggle = async (id: string) => {
    const updatedTodo =
      await client.todo.toggleTodo.mutate({
        id,
      }) as Todo;

    setTodos((prev:Todo[]) =>
      prev.map((todo:Todo) =>
        todo._id === updatedTodo._id
          ? updatedTodo
          : todo
      )
    );
  };

  const handleDelete = async (id: string) => {
    const deletedTodo =
      await client.todo.deleteTodo.mutate({
        id,
      });

    setTodos((prev) =>
      prev.filter(
        (todo) => todo._id !== deletedTodo._id
      )
    );
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo._id);
    setEditingText(todo.task);
  };

  const handleUpdate = async (id: string) => {
    if (editingText.trim().length < 3) {
      alert('Todo must be at least 3 characters');
      return;
    }

    const updatedTodo = await client.todo.updateTodo.mutate({
        id,
        updatedText: editingText.trim(),
      });

    setTodos((prev) =>
      prev.map((todo) =>
        todo._id === updatedTodo._id
          ? updatedTodo
          : todo
      )
    );

    setEditingId(null);
    setEditingText('');
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Todo Manager
        </h1>

        <p className="mt-2 text-slate-400">
          React + tRPC + MongoDB
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-8 flex gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Enter a todo..."
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-cyan-500"
        />

        <button
          type="submit"
          className="rounded-xl bg-cyan-600 px-5 py-3 font-semibold transition hover:bg-cyan-500"
        >
          Add
        </button>
      </form>

      <div className="space-y-3">
        {todos.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
            No todos yet.
          </div>
        )}

        {todos.map((todo) => (
          <div
            key={todo._id}
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-4"
          >
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() =>
                  handleToggle(todo._id)
                }
                className="h-5 w-5"
              />

              {editingId === todo._id ? (
                <input
                  value={editingText}
                  onChange={(e) =>
                    setEditingText(e.target.value)
                  }
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 outline-none"
                />
              ) : (
                <p
                  className={`${
                    todo.completed
                      ? 'text-slate-500 line-through'
                      : 'text-white'
                  }`}
                >
                  {todo.task}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              {editingId === todo._id ? (
                <>
                  <button
                    onClick={() =>
                      handleUpdate(todo._id)
                    }
                    className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => {
                      setEditingId(null);
                      setEditingText('');
                    }}
                    className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() =>
                    startEditing(todo)
                  }
                  className="rounded-lg bg-amber-600 px-3 py-2 text-sm font-medium"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() =>
                  handleDelete(todo._id)
                }
                className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}