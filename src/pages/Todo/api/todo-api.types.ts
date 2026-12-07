import type { Todo } from '../model/todo.model';

export type TodoGetListItemsRequest = {
  page: number;
  limit: number;
};

export type TodoGetListItemsResponse = {
  items: Todo[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type TodoGetItemsByTitleRequest = {
  title: string;
};

export type TodoGetItemsByTitleResponse = Todo[];
