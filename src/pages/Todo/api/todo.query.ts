import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { baseQuery } from '@/shared/api';
import { API_PREFIX } from '@/shared/config';
import { todoQueryKeys } from './todo.keys';
import type {
  TodoGetItemsByTitleRequest,
  TodoGetItemsByTitleResponse,
  TodoGetListItemsRequest,
  TodoGetListItemsResponse,
} from './todo-api.types';

export const useTodoGetItemsByTitle = ({ title }: TodoGetItemsByTitleRequest) => {
  return useQuery({
    queryKey: todoQueryKeys.byTitle(title),
    queryFn: () =>
      baseQuery<TodoGetItemsByTitleResponse>(`${API_PREFIX}/todo/${encodeURIComponent(title)}`),
    enabled: title.trim().length > 0,
  });
};

export const useTodoGetList = (params: TodoGetListItemsRequest) => {
  return useQuery({
    queryKey: todoQueryKeys.list(params),
    queryFn: () =>
      baseQuery<TodoGetListItemsResponse>(`${API_PREFIX}/todo/all-todos`, {
        method: 'POST',
        body: params,
      }),
    placeholderData: keepPreviousData,
  });
};
