import { useMemo, useState } from 'react';
import { ListTodo } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/utils';
import type { Todo, Filter } from '@/types';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos.v1', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string) => {
    const t: Todo = { id: uid(), text, completed: false, createdAt: Date.now() };
    setTodos((prev) => [t, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - remaining;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
        <header className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center shadow-md">
            <ListTodo className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Todos</h1>
            <p className="text-sm text-gray-500">Stay organized. Get things done.</p>
          </div>
        </header>

        <section className="mb-4">
          <TodoInput onAdd={addTodo} />
        </section>

        <FilterBar
          filter={filter}
          onChange={setFilter}
          remaining={remaining}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />

        <ul className="mt-4 space-y-2">
          {filtered.map((t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </ul>

        {filtered.length === 0 && (
          <div className="mt-10 text-center text-gray-400">
            {todos.length === 0
              ? 'No todos yet. Add your first one above!'
              : filter === 'active'
              ? 'No active todos. Nice work!'
              : 'No completed todos yet.'}
          </div>
        )}

        <footer className="mt-12 text-center text-xs text-gray-400">
          Double-click a todo to edit · Saved locally in your browser
        </footer>
      </div>
    </div>
  );
}
