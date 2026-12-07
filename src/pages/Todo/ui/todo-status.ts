import { TodoStatus } from '../model/todo.model';

export const todoStatusLabels: Record<TodoStatus, string> = {
  [TodoStatus.active]: 'Активна',
  [TodoStatus.done]: 'Завершена',
};
