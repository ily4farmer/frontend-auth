import { useQuery } from '@tanstack/react-query';
import { baseQuery } from '@/shared/api';
import type {
  MainGetListPostRequest,
  MainGetListPostResponse,
  MainGetPostByIdRequest,
  MainGetPostByIdResponse,
} from './main.type';

export const useMainGetListPost = ({ limit, page }: MainGetListPostRequest) => {
  return useQuery({
    queryKey: ['mainListPost', { limit, page }],
    queryFn: () =>
      baseQuery<MainGetListPostResponse>(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`,
        {
          method: 'GET',
        },
      ),
    refetchOnMount: false,
  });
};

export const useMainGetPostById = ({ id }: MainGetPostByIdRequest) => {
  return useQuery({
    queryKey: ['mainPost', id],
    queryFn: () =>
      baseQuery<MainGetPostByIdResponse>(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'GET',
      }),
    refetchOnMount: false,
  });
};
