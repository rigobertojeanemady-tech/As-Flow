// types/todo.ts

export type Priority = "Low" | "Medium" | "High";

export type FilterType = "All" | Priority;

export type SortType =
  | "created_at"
  | "-created_at"
  | "priority"
  | "-priority"
  | "title"
  | "-title";

export interface Todo {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  priority: Priority;
  priority_display: string;
  created_at: string;
  updated_at: string;
  finished_at: string | null;
}

export interface CreateTodoInput {
  title: string;
  description?: string | null;
  priority?: Priority;
}

export interface UpdateTodoInput {
  title?: string;
  description?: string | null;
  priority?: Priority;
  completed?: boolean;
}

export interface GetTodosParams {
  priority?: Priority;
  completed?: boolean;
  search?: string;
  ordering?: SortType;
}

export interface ApiError {
  message: string;
  status?: number;
  details?: Record<string, string[]>;
}