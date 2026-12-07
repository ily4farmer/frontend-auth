export const RouteId = {
  main: 'main',
  todo: 'todo',
  notFound: 'notFound',
} as const;

export type RouteIdKeys = keyof typeof RouteId;

export const RouteUrl: Record<RouteIdKeys, string> = {
  [RouteId.main]: '/',
  [RouteId.todo]: '/todo',
  [RouteId.notFound]: '*',
};
