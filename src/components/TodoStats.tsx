import { Todo } from '@/types';
import styles from './TodoStats.module.css';

type TodoStatsProps = {
  todos: Todo[];
  onClearCompleted: () => void;
};

export default function TodoStats({ todos, onClearCompleted }: TodoStatsProps) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const remaining = total - completed;

  return (
    <div className={styles.stats}>
      <span className={styles.count}>
        {remaining} task{remaining !== 1 ? 's' : ''} left
      </span>
      {completed > 0 && (
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          Clear completed ({completed})
        </button>
      )}
    </div>
  );
}
