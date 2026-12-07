import { useRef } from 'react';
import { useTodoCreateItem } from '../api/todo.mutation';
import type { TodoDraft } from './todo.model';

type CreateTodoViewModelOptions = {
  onCreated: () => void;
  onCreateError: () => void;
};

export const useCreateTodoViewModel = ({
  onCreated,
  onCreateError,
}: CreateTodoViewModelOptions) => {
  const { mutate, isPending } = useTodoCreateItem();
  const submissionInFlight = useRef(false);

  const createTodo = (draft: TodoDraft) => {
    if (submissionInFlight.current) return;

    submissionInFlight.current = true;
    mutate(draft, {
      onSuccess: onCreated,
      onError: onCreateError,
      onSettled: () => {
        submissionInFlight.current = false;
      },
    });
  };

  return { createTodo, isCreating: isPending };
};
