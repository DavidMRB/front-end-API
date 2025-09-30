import type { 
  Todo, 
  CreateTodoRequest, 
  UpdateTodoRequest, 
  ApiResponse,
  TodosListResponse 
} from '../types/todo.types';

const API_BASE_URL = 'https://todoapitest.juansegaliz.com';

export const todoService = {
  // GET /Todos - Obtener todos los todos
  async getAllTodos(): Promise<Todo[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`);
      if (!response.ok) throw new Error('Error al obtener los todos');
      
      const data: TodosListResponse = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error en getAllTodos:', error);
      throw error;
    }
  },

  // GET /Todos/{id} - Obtener un todo específico
  async getTodoById(id: number): Promise<Todo> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`);
      if (!response.ok) throw new Error(`Error al obtener el todo ${id}`);
      
      const data: ApiResponse<Todo> = await response.json();
      return data.data;
    } catch (error) {
      console.error(`Error en getTodoById(${id}):`, error);
      throw error;
    }
  },

  // POST /Todos - Crear un nuevo todo
  async createTodo(todo: CreateTodoRequest): Promise<Todo> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todo),
      });
      
      if (!response.ok) throw new Error('Error al crear el todo');
      
      const data: ApiResponse<Todo> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error en createTodo:', error);
      throw error;
    }
  },

  // PUT /Todos/{id} - Actualizar un todo existente
  async updateTodo(id: number, todo: UpdateTodoRequest): Promise<Todo> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todo),
      });
      
      if (!response.ok) throw new Error(`Error al actualizar el todo ${id}`);
      
      const data: ApiResponse<Todo> = await response.json();
      return data.data;
    } catch (error) {
      console.error(`Error en updateTodo(${id}):`, error);
      throw error;
    }
  },

  // DELETE /Todos/{id} - Eliminar un todo
  async deleteTodo(id: number): Promise<string> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error(`Error al eliminar el todo ${id}`);
      
      const data: ApiResponse<string> = await response.json();
      return data.data;
    } catch (error) {
      console.error(`Error en deleteTodo(${id}):`, error);
      throw error;
    }
  },
};