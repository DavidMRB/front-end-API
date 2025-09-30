import type React from "react"

import { useState } from "react"

interface Todo {
  id: number
  title: string
  completed: boolean
  userId?: number
}

export default function UpdateTodo() {
  const [todoId, setTodoId] = useState("")
  const [todo, setTodo] = useState<Todo | null>(null)
  const [loading, setLoading] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const fetchTodo = async () => {
    if (!todoId.trim()) {
      setMessage({ type: "error", text: "Por favor ingresa un ID" })
      return
    }

    try {
      setLoading(true)
      setMessage(null)
      setTodo(null)

      const response = await fetch(`https://todoapitest.juansegaliz.com/todos/${todoId}`)

      if (!response.ok) {
        throw new Error("Todo no encontrado")
      }

      const data = await response.json()
      setTodo(data)
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error al buscar el todo",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!todo) return

    try {
      setUpdating(true)
      setMessage(null)

      const response = await fetch(`https://todoapitest.juansegaliz.com/todos/${todo.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(todo),
      })

      if (!response.ok) {
        throw new Error("Error al actualizar el todo")
      }

      setMessage({
        type: "success",
        text: `Todo ID ${todo.id} actualizado exitosamente`,
      })
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error desconocido",
      })
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8 border border-[#B4CDED]">
        <h2 className="text-3xl font-bold text-[#0D1821] mb-6">Actualizar Todo</h2>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-[#BFCC94] text-[#0D1821]"
                : "bg-red-50 text-red-600 border border-red-200"
            }`}
          >
            <p className="font-medium">{message.text}</p>
          </div>
        )}

        <div className="mb-8">
          <label htmlFor="searchId" className="block text-[#0D1821] font-medium mb-2">
            Buscar Todo por ID
          </label>
          <div className="flex gap-3">
            <input
              type="number"
              id="searchId"
              value={todoId}
              onChange={(e) => setTodoId(e.target.value)}
              placeholder="Ingresa el ID del todo"
              className="flex-1 px-4 py-3 border-2 border-[#B4CDED] rounded-lg focus:outline-none focus:border-[#344966] transition-colors"
              disabled={loading}
            />
            <button
              onClick={fetchTodo}
              disabled={loading}
              className="px-6 py-3 bg-[#344966] text-[#F0F4EF] rounded-lg hover:bg-[#0D1821] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Buscando..." : "Buscar"}
            </button>
          </div>
        </div>

        {todo && (
          <form onSubmit={handleUpdate} className="space-y-6 pt-6 border-t border-[#B4CDED]">
            <div>
              <label className="block text-[#0D1821] font-medium mb-2">ID del Todo</label>
              <input
                type="text"
                value={todo.id}
                disabled
                className="w-full px-4 py-3 border-2 border-[#B4CDED] rounded-lg bg-gray-50 text-gray-500"
              />
            </div>

            <div>
              <label htmlFor="title" className="block text-[#0D1821] font-medium mb-2">
                Título del Todo *
              </label>
              <input
                type="text"
                id="title"
                value={todo.title}
                onChange={(e) => setTodo({ ...todo, title: e.target.value })}
                placeholder="Ingresa el título del todo"
                className="w-full px-4 py-3 border-2 border-[#B4CDED] rounded-lg focus:outline-none focus:border-[#344966] transition-colors"
                disabled={updating}
              />
            </div>

            {todo.userId && (
              <div>
                <label htmlFor="userId" className="block text-[#0D1821] font-medium mb-2">
                  ID de Usuario
                </label>
                <input
                  type="number"
                  id="userId"
                  value={todo.userId}
                  onChange={(e) => setTodo({ ...todo, userId: Number.parseInt(e.target.value) || 1 })}
                  min="1"
                  className="w-full px-4 py-3 border-2 border-[#B4CDED] rounded-lg focus:outline-none focus:border-[#344966] transition-colors"
                  disabled={updating}
                />
              </div>
            )}

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="completed"
                checked={todo.completed}
                onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
                className="w-5 h-5 accent-[#BFCC94] cursor-pointer"
                disabled={updating}
              />
              <label htmlFor="completed" className="text-[#0D1821] font-medium cursor-pointer">
                Marcar como completado
              </label>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={updating}
                className="flex-1 px-6 py-3 bg-[#BFCC94] text-[#0D1821] rounded-lg hover:bg-[#a8b582] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updating ? "Actualizando..." : "Actualizar Todo"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTodo(null)
                  setTodoId("")
                  setMessage(null)
                }}
                disabled={updating}
                className="px-6 py-3 bg-[#B4CDED] text-[#344966] rounded-lg hover:bg-[#a3b9d9] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 pt-6 border-t border-[#B4CDED]">
          <a href="/" className="inline-block text-[#344966] hover:text-[#0D1821] font-medium transition-colors">
            ← Volver a la lista
          </a>
        </div>
      </div>
    </div>
  )
}