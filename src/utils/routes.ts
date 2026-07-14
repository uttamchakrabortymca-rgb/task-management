export const route = {
  // Root level
  auth: 'Auth',
  app: 'App',

  // Auth Stack Routes
  login: 'Login',
  register: 'Register',

  // App Stack Routes
  home: 'Home',
  taskDetails: 'TaskDetails',
  addTask: 'AddTask',
  editTask: 'EditTask',
  settings: 'Settings',
} as const;

// Type helper for route keys
export type RouteKey = keyof typeof route;
export type RouteName = typeof route[RouteKey];
