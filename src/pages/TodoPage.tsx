import styles from './TodoPage.module.css';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import TodoStats from '@/components/TodoStats';
import { useTodos } from '@/hooks/useTodos';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    todos,
    filter,
    filteredTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <CheckSquare size={32} color="var(--color-primary)" />
          <h1 className={styles.title}>My Todos</h1>
        </header>

        <TodoInput onAdd={addTodo} />

        <TodoFilter filter={filter} onFilterChange={setFilter} />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        <TodoStats
          todos={todos}
          onClearCompleted={clearCompleted}
        />
      </div>
    </div>
  );
}
