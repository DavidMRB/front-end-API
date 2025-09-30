import { useState, useEffect } from 'react';
import type { Todo, CreateTodoRequest, UpdateTodoRequest } from '../types/todo.types';
import { todoService } from '../services/todoService';
import { TodoList } from './TodoList';
import { TodoForm } from './TodoForm';
import { TodoModal } from './TodoModal';

export const TodoApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Cargar todos al iniciar
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoService.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError('Error al cargar los todos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (todo: CreateTodoRequest) => {
    try {
      await todoService.createTodo(todo);
      await loadTodos();
    } catch (err) {
      setError('Error al crear el todo');
      console.error(err);
    }
  };

  const handleUpdate = async (id: number, todo: UpdateTodoRequest) => {
    try {
      await todoService.updateTodo(id, todo);
      await loadTodos();
      setIsModalOpen(false);
      setSelectedTodo(null);
    } catch (err) {
      setError('Error al actualizar el todo');
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este todo?')) return;
    
    try {
      await todoService.deleteTodo(id);
      await loadTodos();
    } catch (err) {
      setError('Error al eliminar el todo');
      console.error(err);
    }
  };

  const handleToggleComplete = async (todo: Todo) => {
    const updateData: UpdateTodoRequest = {
      title: todo.title,
      description: todo.description,
      isCompleted: !todo.isCompleted,
      priority: todo.priority,
      dueAt: todo.dueAt,
    };
    await handleUpdate(todo.id, updateData);
  };

  const handleEdit = (todo: Todo) => {
    setSelectedTodo(todo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTodo(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Todo App
        </h1>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Crear nuevo todo
          </h2>
          <TodoForm onSubmit={handleCreate} />
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Cargando todos...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {isModalOpen && selectedTodo && (
          <TodoModal
            todo={selectedTodo}
            onClose={handleCloseModal}
            onUpdate={handleUpdate}
          />
        )}
      </div>
    </div>
  );
};