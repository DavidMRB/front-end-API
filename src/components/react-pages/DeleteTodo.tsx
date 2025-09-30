import { useState } from "react"

interface Todo {
  id: number
  title: string
  completed: boolean
  userId?: number
}

export default function DeleteTodo() {
  const [todoId, setTodoId] = useState("")
  const [todo, setTodo] = useState<Todo | null>(null)
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  const fetchTodo = async () => {
    if (!todoId.trim()) {
      setMessage({ type: "error", text: "Por favor ingresa un ID" })
      return
    }

    try {
      setLoading(true)
      setMessage(null)
      setTodo(null)
      setShowConfirm(false)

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

  const handleDelete = async () => {
    if (!todo) return

    try {
      setDeleting(true)
      setMessage(null)

      const response = await fetch(`https://todoapitest.juansegaliz.com/todos/${todo.id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Error al eliminar el todo")
      }

      setMessage({
        type: "success",
        text: `Todo ID ${todo.id} eliminado exitosamente`,
      })

      setTodo(null)
      setTodoId("")
      setShowConfirm(false)
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Error desconocido",
      })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8 border border-[#B4CDED]">
        <h2 className="text-3xl font-bold text-[#0D1821] mb-6">Eliminar Todo</h2>

        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 font-medium">⚠️ Advertencia: Esta acción no se puede deshacer</p>
        </div>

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
          <div className="space-y-6 pt-6 border-t border-[#B4CDED]">
            <div className="bg-gray-50 rounded-lg p-6 border-2 border-[#B4CDED]">
              <h3 className="text-lg font-bold text-[#0D1821] mb-4">Información del Todo a Eliminar</h3>

              <div className="space-y-3">
                <div>
                  <span className="text-[#344966] font-medium">ID:</span>
                  <span className="ml-2 text-[#0D1821]">{todo.id}</span>
                </div>
                <div>
                  <span className="text-[#344966] font-medium">Título:</span>
                  <p className="mt-1 text-[#0D1821] leading-relaxed">{todo.title}</p>
                </div>
                <div>
                  <span className="text-[#344966] font-medium">Estado:</span>
                  <span
                    className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                      todo.completed ? "bg-[#BFCC94] text-[#0D1821]" : "bg-[#B4CDED] text-[#344966]"
                    }`}
                  >
                    {todo.completed ? "Completado" : "Pendiente"}
                  </span>
                </div>
                {todo.userId && (
                  <div>
                    <span className="text-[#344966] font-medium">Usuario ID:</span>
                    <span className="ml-2 text-[#0D1821]">{todo.userId}</span>
                  </div>
                )}
              </div>
            </div>

            {!showConfirm ? (
              <div className="flex gap-4">
                <button
                  onClick={() => setShowConfirm(true)}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
                >
                  Eliminar Todo
                </button>
                <button
                  onClick={() => {
                    setTodo(null)
                    setTodoId("")
                    setMessage(null)
                  }}
                  className="px-6 py-3 bg-[#B4CDED] text-[#344966] rounded-lg hover:bg-[#a3b9d9] transition-colors font-medium"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
                <p className="text-red-700 font-bold mb-4 text-center">
                  ¿Estás seguro de que deseas eliminar este todo?
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deleting ? "Eliminando..." : "Sí, Eliminar"}
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    disabled={deleting}
                    className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    No, Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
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