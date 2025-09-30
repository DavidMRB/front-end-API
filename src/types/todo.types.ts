export interface Todo {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: number;
  dueAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoRequest {
  title: string;
  description: string;
  priority: number;
  dueAt: string;
}

export interface UpdateTodoRequest {
  title: string;
  description: string;
  isCompleted: boolean;
  priority: number;
  dueAt: string;
}

export interface ApiResponse<T> {
  code: number;
  data: T;
  messages: string[];
}

export interface TodosListResponse {
  code: number;
  data: Todo[];
  messages: string[];
}