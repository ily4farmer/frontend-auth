import { useEffect, useRef, useState } from 'react';
import { useTodoDeleteItemById } from '../api/todo.mutation';
import { useTodoGetList } from '../api/todo.query';
import type { Todo } from './todo.model';

const PAGE_SIZE = 10;

type TodoListViewModelOptions = {
  onDeleted: () => void;
  onDeleteError: () => void;
};

export const useTodoListViewModel = ({ onDeleted, onDeleteError }: TodoListViewModelOptions) => {
  const [page, setPage] = useState(1);
  const { data, isError, isFetching, isPending, isPlaceholderData, refetch } = useTodoGetList({
    page,
    limit: PAGE_SIZE,
  });
  const { mutate, isPending: isDeleting, variables: deletingId } = useTodoDeleteItemById();
  const deletionInFlight = useRef(false);

  const lastPage = Math.max(1, data?.totalPages ?? page);
  const pageIsOutOfRange = !isPlaceholderData && page > lastPage;
  const isListLoading = isPending || isFetching || pageIsOutOfRange;

  useEffect(() => {
    if (pageIsOutOfRange) setPage(currentPage => Math.min(currentPage, lastPage));
  }, [lastPage, pageIsOutOfRange]);

  const deleteTodo = (id: Todo['id']) => {
    if (isListLoading || deletionInFlight.current) return;

    deletionInFlight.current = true;
    mutate(id, {
      onSuccess: onDeleted,
      onError: onDeleteError,
      onSettled: () => {
        deletionInFlight.current = false;
      },
    });
  };

  const list =
    isError && !data
      ? null
      : {
          items: data?.items ?? [],
          loading: isListLoading,
          page,
          pageSize: PAGE_SIZE,
          total: data?.total ?? 0,
          deleteDisabled: isListLoading || isDeleting,
          pendingDeleteId: isDeleting ? deletingId : undefined,
        };

  return {
    list,
    isError,
    isFetching,
    changePage: (nextPage: number) => setPage(nextPage),
    retry: () => {
      void refetch();
    },
    deleteTodo,
  };
};
