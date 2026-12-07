import type { PostModel } from '../model';

export type MainGetListPostRequest = {
  page: number;
  limit: number;
};

export type MainGetListPostResponse = PostModel[];

export type MainGetPostByIdRequest = {
  id: number;
};
export type MainGetPostByIdResponse = PostModel;
