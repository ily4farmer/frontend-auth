import { useMutation, useQueryClient } from '@tanstack/react-query';
import { baseQuery } from '@/shared/api';
import { API_PREFIX } from '@/shared/config';
import type { Todo, TodoDraft } from '../model/todo.model';
import { todoQueryKeys } from './todo.keys';

export const useTodoCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TodoDraft) =>
      baseQuery<Todo>(`${API_PREFIX}/todo/create`, {
        method: 'POST',
        body: data,
      }),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: todoQueryKeys.all,
      });
    },
  });
};

export const useTodoDeleteItemById = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: Todo['id']) =>
      baseQuery<void>(`${API_PREFIX}/todo/${id}`, {
        method: 'DELETE',
      }),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: todoQueryKeys.all,
      });
    },
  });
};
