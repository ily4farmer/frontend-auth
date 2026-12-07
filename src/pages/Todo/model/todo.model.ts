export const TodoStatus = {
  active: 'active',
  done: 'done',
} as const;

export type TodoStatus = keyof typeof TodoStatus;

export type Todo = {
  id: number;
  title: string;
  status: TodoStatus;
  createdAt: string;
  updatedAt: string;
};

export type TodoDraft = Pick<Todo, 'title' | 'status'>;
