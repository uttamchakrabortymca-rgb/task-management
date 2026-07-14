export interface AppStrings {
  // App info
  appName: string;
  welcome: string;

  // Authentication
  login: string;
  logout: string;
  register: string;
  email: string;
  password: string;
  confirmPassword: string;
  forgotPassword: string;
  dontHaveAccount: string;
  alreadyHaveAccount: string;

  // Navigation
  home: string;
  settings: string;
  taskDetails: string;

  // Task actions
  addTask: string;
  editTask: string;
  title: string;
  description: string;
  dueDate: string;

  // Task status
  completed: string;
  incomplete: string;

  // Common actions
  save: string;
  delete: string;
  cancel: string;
  confirm: string;

  // States
  loading: string;
  syncing: string;

  // Messages
  noTasks: string;
  offline: string;
  online: string;
}

export const strings: AppStrings = {
  // App info
  appName: 'Task Manager',
  welcome: 'Welcome',

  // Authentication
  login: 'Login',
  logout: 'Logout',
  register: 'Register',
  email: 'Email',
  password: 'Password',
  confirmPassword: 'Confirm Password',
  forgotPassword: 'Forgot Password?',
  dontHaveAccount: "Don't have an account?",
  alreadyHaveAccount: 'Already have an account?',

  // Navigation
  home: 'Home',
  settings: 'Settings',
  taskDetails: 'Task Details',

  // Task actions
  addTask: 'Add Task',
  editTask: 'Edit Task',
  title: 'Title',
  description: 'Description',
  dueDate: 'Due Date',

  // Task status
  completed: 'Completed',
  incomplete: 'Incomplete',

  // Common actions
  save: 'Save',
  delete: 'Delete',
  cancel: 'Cancel',
  confirm: 'Confirm',

  // States
  loading: 'Loading...',
  syncing: 'Syncing...',

  // Messages
  noTasks: 'No tasks yet',
  offline: 'You are offline',
  online: 'Back online',
};
