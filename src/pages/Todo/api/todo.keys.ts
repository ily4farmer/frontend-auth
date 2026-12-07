import type { TodoGetListItemsRequest } from './todo-api.types';

const todoKey = ['todo'] as const;

export const todoQueryKeys = {
  all: todoKey,
  list: (params: TodoGetListItemsRequest) => [...todoKey, 'list', params] as const,
  byTitle: (title: string) => [...todoKey, 'by-title', title] as const,
};
